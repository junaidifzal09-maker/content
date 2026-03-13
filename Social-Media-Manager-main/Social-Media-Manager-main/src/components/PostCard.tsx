import { Twitter, Linkedin, Instagram, Sparkles, Calendar } from 'lucide-react';
import { Post, PostStatus } from '@/hooks/usePosts';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';
import { cn } from '@/lib/utils';

const platformIcons = {
  twitter: Twitter,
  linkedin: Linkedin,
  instagram: Instagram,
};

const platformColors = {
  twitter: 'text-[#1DA1F2]',
  linkedin: 'text-[#0A66C2]',
  instagram: 'text-[#E4405F]',
};

const statusVariants: Record<PostStatus, 'pending' | 'approved' | 'rejected' | 'published'> = {
  pending: 'pending',
  approved: 'approved',
  rejected: 'rejected',
  published: 'published',
};

interface PostCardProps {
  post: Post;
  onApprove?: (postId: string) => void;
  onReject?: (postId: string) => void;
  onPublish?: (postId: string) => void;
  delay?: number;
}

export function PostCard({ post, onApprove, onReject, onPublish, delay = 0 }: PostCardProps) {
  const { isManager } = useAuth();
  const PlatformIcon = platformIcons[post.platform];

  const formatDate = (dateString: string) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date(dateString));
  };

  return (
    <div
      className="bg-card rounded-xl border border-border p-5 shadow-sm card-hover animate-fade-in"
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={cn('p-2 rounded-lg bg-muted', platformColors[post.platform])}>
            <PlatformIcon className="w-5 h-5" />
          </div>
          <div>
            <p className="font-medium capitalize">{post.platform}</p>
            <p className="text-xs text-muted-foreground">
              {post.profiles?.full_name || 'Unknown User'}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {post.is_ai_generated && (
            <Badge variant="ai" className="gap-1">
              <Sparkles className="w-3 h-3" />
              AI
            </Badge>
          )}
          <Badge variant={statusVariants[post.status]} className="capitalize">
            {post.status}
          </Badge>
        </div>
      </div>

      {/* Content */}
      <p className="text-sm text-foreground leading-relaxed mb-4">{post.content}</p>

      {/* Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-border">
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Calendar className="w-3.5 h-3.5" />
          {formatDate(post.created_at)}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          {isManager && post.status === 'pending' && (
            <>
              <Button
                size="sm"
                variant="success"
                onClick={() => onApprove?.(post.id)}
              >
                Approve
              </Button>
              <Button
                size="sm"
                variant="destructive"
                onClick={() => onReject?.(post.id)}
              >
                Reject
              </Button>
            </>
          )}
          {isManager && post.status === 'approved' && (
            <Button
              size="sm"
              variant="gradient"
              onClick={() => onPublish?.(post.id)}
            >
              Publish
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
