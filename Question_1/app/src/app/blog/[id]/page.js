"use client";

import { useParams } from 'next/navigation';

export default function ProfilePage() {
  const params = useParams();
  const id = params.id;

  return (
    <div>
      <h1>Blog Post ID: {id}</h1>
    </div>
  );
}