import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { PageHeader } from '@/components/page-header';
import { mockForumPosts } from '@/lib/mock-data';
import { MessageSquare, Send, ThumbsUp } from 'lucide-react';

export default function CommunityPage() {
  return (
    <div className="container mx-auto max-w-4xl px-0">
      <PageHeader
        title="Community Forum"
        description="Connect with others, ask questions, and share your journey."
      />

      <Card className="mt-8">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Create a New Post</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input placeholder="Post title..." />
          <Textarea placeholder="Share your thoughts..." />
        </CardContent>
        <CardFooter>
          <Button>
            <Send className="mr-2 h-4 w-4" /> Post
          </Button>
        </CardFooter>
      </Card>

      <div className="mt-8 space-y-6">
        <h2 className="text-2xl font-bold font-headline">Recent Discussions</h2>
        {mockForumPosts.map((post) => (
          <Card key={post.id}>
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <CardTitle className="font-headline text-xl">
                  {post.title}
                </CardTitle>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Avatar className="h-6 w-6">
                    <AvatarImage src={`https://i.pravatar.cc/40?u=${post.author}`} />
                    <AvatarFallback>{post.author.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <span>{post.author}</span>
                </div>
              </div>
              <CardDescription>{post.createdAt}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-foreground/80">{post.content}</p>
            </CardContent>
            <CardFooter className="flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <ThumbsUp className="h-4 w-4" />
                <span>{post.likes}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MessageSquare className="h-4 w-4" />
                <span>{post.comments}</span>
              </div>
              <Button variant="ghost" size="sm" className="ml-auto">
                Reply
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
