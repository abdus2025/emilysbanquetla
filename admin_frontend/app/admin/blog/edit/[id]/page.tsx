import AdminBlogForm from '@/components/AdminBlogForm';
import { use } from 'react';

export default function BlogEditPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  return <AdminBlogForm mode="edit" postId={id} />;
}