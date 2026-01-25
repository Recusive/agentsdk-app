import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { cache } from 'react';

const BLOG_DIR = path.join(process.cwd(), 'app/blog/_content');

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
  tags: string[];
  content: string;
}

export interface BlogPostMeta {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
  tags: string[];
}

interface Frontmatter {
  title?: string;
  description?: string;
  date?: string;
  author?: string;
  tags?: string[];
}

export const getAllPosts = cache((): BlogPostMeta[] => {
  if (!fs.existsSync(BLOG_DIR)) {
    return [];
  }

  const files = fs.readdirSync(BLOG_DIR).filter((file) => file.endsWith('.mdx'));

  const posts = files.map((file) => {
    const slug = file.replace(/\.mdx$/, '');
    const filePath = path.join(BLOG_DIR, file);
    const fileContent = fs.readFileSync(filePath, 'utf-8');
    const { data } = matter(fileContent);
    const frontmatter = data as Frontmatter;

    return {
      slug,
      title: frontmatter.title ?? 'Untitled',
      description: frontmatter.description ?? '',
      date: frontmatter.date ?? new Date().toISOString().split('T')[0] ?? '',
      author: frontmatter.author ?? 'Anonymous',
      tags: frontmatter.tags ?? [],
    };
  });

  // Sort by date (newest first)
  return posts.toSorted((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
});

export const getPostBySlug = cache((slug: string): BlogPost | null => {
  const filePath = path.join(BLOG_DIR, `${slug}.mdx`);

  if (!fs.existsSync(filePath)) {
    return null;
  }

  const fileContent = fs.readFileSync(filePath, 'utf-8');
  const { data, content } = matter(fileContent);
  const frontmatter = data as Frontmatter;

  return {
    slug,
    title: frontmatter.title ?? 'Untitled',
    description: frontmatter.description ?? '',
    date: frontmatter.date ?? new Date().toISOString().split('T')[0] ?? '',
    author: frontmatter.author ?? 'Anonymous',
    tags: frontmatter.tags ?? [],
    content,
  };
});

export function getAllSlugs(): string[] {
  if (!fs.existsSync(BLOG_DIR)) {
    return [];
  }

  return fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith('.mdx'))
    .map((file) => file.replace(/\.mdx$/, ''));
}

export function getRelatedPosts(currentSlug: string, limit: number = 2): BlogPostMeta[] {
  return getAllPosts()
    .filter((post) => post.slug !== currentSlug)
    .slice(0, limit);
}
