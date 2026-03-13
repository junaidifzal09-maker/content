import { useState } from 'react';
import { FileText, Clock, CheckCircle, Send, Plus } from 'lucide-react';
import { AppSidebar } from '@/components/AppSidebar';
import { StatsCard } from '@/components/StatsCard';
import { PostCard } from '@/components/PostCard';
import { CreatePostModal } from '@/components/CreatePostModal';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';
import { usePosts, Platform, PostStatus } from '@/hooks/usePosts';
import { useToast } from '@/hooks/use-toast';

type TabType = 'dashboard' | 'posts' | 'approvals';

export function Dashboard() {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState<PostStatus | 'all'>('all');
  
  const { profile, isManager } = useAuth();
  const { 
    posts, 
    loading, 
    addPost, 
    updatePostStatus, 
    getVisiblePosts, 
    getPendingPosts 
  } = usePosts();
  const { toast } = useToast();

  const visiblePosts = getVisiblePosts();
  const pendingPosts = getPendingPosts();

  const filteredPosts = statusFilter === 'all'
    ? visiblePosts
    : visiblePosts.filter((p) => p.status === statusFilter);

  const stats = {
    total: visiblePosts.length,
    pending: visiblePosts.filter((p) => p.status === 'pending').length,
    approved: visiblePosts.filter((p) => p.status === 'approved').length,
    published: visiblePosts.filter((p) => p.status === 'published').length,
  };

  const handleCreatePost = async (content: string, platform: Platform, isAiGenerated: boolean) => {
    try {
      await addPost(content, platform, isAiGenerated);
      toast({
        title: 'Post Created',
        description: 'Your post has been submitted for approval.',
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to create post. Please try again.',
        variant: 'destructive',
      });
    }
  };

  const handleApprove = async (postId: string) => {
    try {
      await updatePostStatus(postId, 'approved');
      toast({
        title: 'Post Approved',
        description: 'The post has been approved and is ready to publish.',
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to approve post.',
        variant: 'destructive',
      });
    }
  };

  const handleReject = async (postId: string) => {
    try {
      await updatePostStatus(postId, 'rejected');
      toast({
        title: 'Post Rejected',
        description: 'The post has been rejected.',
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to reject post.',
        variant: 'destructive',
      });
    }
  };

  const handlePublish = async (postId: string) => {
    try {
      await updatePostStatus(postId, 'published');
      toast({
        title: 'Post Published',
        description: 'The post is now live!',
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to publish post.',
        variant: 'destructive',
      });
    }
  };

  const statusFilters: { value: PostStatus | 'all'; label: string }[] = [
    { value: 'all', label: 'All Posts' },
    { value: 'pending', label: 'Pending' },
    { value: 'approved', label: 'Approved' },
    { value: 'rejected', label: 'Rejected' },
    { value: 'published', label: 'Published' },
  ];

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="animate-pulse text-muted-foreground">Loading...</div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-background">
      <AppSidebar activeTab={activeTab} onTabChange={(tab) => setActiveTab(tab as TabType)} />

      <main className="flex-1 p-8 overflow-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              {activeTab === 'dashboard' && 'Dashboard'}
              {activeTab === 'posts' && 'Posts'}
              {activeTab === 'approvals' && 'Pending Approvals'}
            </h1>
            <p className="text-muted-foreground mt-1">
              {activeTab === 'dashboard' && `Welcome back, ${profile?.full_name || 'User'}`}
              {activeTab === 'posts' && 'Manage your social media content'}
              {activeTab === 'approvals' && 'Review and approve team content'}
            </p>
          </div>
          <Button variant="gradient" onClick={() => setIsModalOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Create Post
          </Button>
        </div>

        {/* Dashboard View */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatsCard
                title="Total Posts"
                value={stats.total}
                icon={FileText}
                variant="primary"
                delay={0}
              />
              <StatsCard
                title="Pending"
                value={stats.pending}
                icon={Clock}
                variant="warning"
                delay={100}
              />
              <StatsCard
                title="Approved"
                value={stats.approved}
                icon={CheckCircle}
                variant="success"
                delay={200}
              />
              <StatsCard
                title="Published"
                value={stats.published}
                icon={Send}
                variant="info"
                delay={300}
              />
            </div>

            {/* Recent Posts */}
            <div>
              <h2 className="text-xl font-semibold mb-4">Recent Posts</h2>
              <div className="grid gap-4">
                {visiblePosts.slice(0, 3).map((post, index) => (
                  <PostCard
                    key={post.id}
                    post={post}
                    onApprove={handleApprove}
                    onReject={handleReject}
                    onPublish={handlePublish}
                    delay={index * 100}
                  />
                ))}
                {visiblePosts.length === 0 && (
                  <div className="text-center py-12 text-muted-foreground">
                    No posts yet. Create your first post!
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Posts View */}
        {activeTab === 'posts' && (
          <div className="space-y-6">
            {/* Filters */}
            <div className="flex flex-wrap gap-2">
              {statusFilters.map((filter) => (
                <Button
                  key={filter.value}
                  variant={statusFilter === filter.value ? 'gradient' : 'outline'}
                  size="sm"
                  onClick={() => setStatusFilter(filter.value)}
                >
                  {filter.label}
                </Button>
              ))}
            </div>

            {/* Posts Grid */}
            <div className="grid gap-4 md:grid-cols-2">
              {filteredPosts.map((post, index) => (
                <PostCard
                  key={post.id}
                  post={post}
                  onApprove={handleApprove}
                  onReject={handleReject}
                  onPublish={handlePublish}
                  delay={index * 100}
                />
              ))}
              {filteredPosts.length === 0 && (
                <div className="col-span-2 text-center py-12 text-muted-foreground">
                  No posts found. Create your first post!
                </div>
              )}
            </div>
          </div>
        )}

        {/* Approvals View (Manager Only) */}
        {activeTab === 'approvals' && isManager && (
          <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
              {pendingPosts.map((post, index) => (
                <PostCard
                  key={post.id}
                  post={post}
                  onApprove={handleApprove}
                  onReject={handleReject}
                  delay={index * 100}
                />
              ))}
              {pendingPosts.length === 0 && (
                <div className="col-span-2 text-center py-12 text-muted-foreground">
                  No pending posts to review.
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      <CreatePostModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleCreatePost}
      />
    </div>
  );
}
