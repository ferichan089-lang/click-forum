"use client";

import { useState, useMemo } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PostCard } from "./post-card";
import { CreatePost } from "./create-post";
import { feedPosts } from "@/lib/mock-data";
import type { Post } from "@/lib/types";

export function Feed() {
  const [posts, setPosts] = useState<Post[]>(() => [...feedPosts]);
  
  const trendingPosts = useMemo(() => 
    [...posts].sort((a, b) => b.likes - a.likes), 
    [posts]
  );

  const handleNewPost = (content: string) => {
    const newPost: Post = {
      id: `new-${posts.length + 1}`,
      author: {
        address: "0xYOUR...ADDR",
        displayName: "You",
        avatar: "",
      },
      content,
      likes: 0,
      comments: 0,
      reposts: 0,
      timestamp: "now",
      isLiked: false,
    };
    setPosts([newPost, ...posts]);
  };

  return (
    <div className="space-y-4">
      <CreatePost onPost={handleNewPost} />
      
      <Tabs defaultValue="for-you" className="w-full">
        <TabsList className="w-full justify-start border-b border-border bg-transparent p-0">
          <TabsTrigger
            value="for-you"
            className="rounded-none border-b-2 border-transparent px-6 py-3 data-[state=active]:border-primary data-[state=active]:bg-transparent"
          >
            For You
          </TabsTrigger>
          <TabsTrigger
            value="following"
            className="rounded-none border-b-2 border-transparent px-6 py-3 data-[state=active]:border-primary data-[state=active]:bg-transparent"
          >
            Following
          </TabsTrigger>
          <TabsTrigger
            value="trending"
            className="rounded-none border-b-2 border-transparent px-6 py-3 data-[state=active]:border-primary data-[state=active]:bg-transparent"
          >
            Trending
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="for-you" className="mt-4 space-y-4">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </TabsContent>
        
        <TabsContent value="following" className="mt-4 space-y-4">
          <div className="rounded-lg border border-border bg-card p-8 text-center">
            <p className="text-muted-foreground">
              Connect your wallet to see posts from people you follow
            </p>
          </div>
        </TabsContent>
        
        <TabsContent value="trending" className="mt-4 space-y-4">
          {trendingPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}
