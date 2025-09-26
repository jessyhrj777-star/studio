import Image from 'next/image';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { PageHeader } from '@/components/page-header';
import { mockArticles } from '@/lib/mock-data';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ResourcesPage() {
  return (
    <div className="container mx-auto px-0">
      <PageHeader
        title="Resources"
        description="A library of articles to help you learn more about your health."
      />
      <div className="mt-8 grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2">
        {mockArticles.map((article) => (
          <Card key={article.id} className="flex flex-col">
            <CardHeader className="p-0">
              {article.image && (
                <Image
                  src={article.image.imageUrl}
                  alt={article.image.description}
                  width={600}
                  height={400}
                  className="rounded-t-lg object-cover"
                  data-ai-hint={article.image.imageHint}
                />
              )}
            </CardHeader>
            <div className="flex flex-1 flex-col p-6">
              <CardTitle className="font-headline text-2xl">
                {article.title}
              </CardTitle>
              <CardDescription className="mt-2 flex-1">
                {article.excerpt}
              </CardDescription>
              <CardFooter className="mt-4 p-0">
                <Button asChild variant="link" className="p-0">
                  <Link href="#">
                    Read More <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
