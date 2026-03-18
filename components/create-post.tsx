"use client";

import { useState } from "react";
import { ImagePlus, AtSign, Smile } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import { useWallet } from "@/lib/wallet-context";

interface CreatePostProps {
  onPost: (content: string) => void;
}

export function CreatePost({ onPost }: CreatePostProps) {
  const [content, setContent] = useState("");
  const { isConnected } = useWallet();

  const handleSubmit = () => {
    if (content.trim()) {
      onPost(content);
      setContent("");
    }
  };

  return (
    <Card className="border-border bg-card">
      <CardContent className="p-4">
        <div className="flex gap-3">
          <Avatar className="h-10 w-10 shrink-0">
            <AvatarFallback className="bg-primary/20 text-primary">
              {isConnected ? "YO" : "??"}
            </AvatarFallback>
          </Avatar>

          <div className="min-w-0 flex-1">
            <Textarea
              placeholder={
                isConnected
                  ? "What's happening in the memecoin world?"
                  : "Connect wallet to post..."
              }
              value={content}
              onChange={(e) => setContent(e.target.value)}
              disabled={!isConnected}
              className="min-h-[80px] resize-none border-0 bg-transparent p-0 text-lg placeholder:text-muted-foreground focus-visible:ring-0"
            />

            <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
              <div className="flex gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-primary hover:bg-primary/10"
                  disabled={!isConnected}
                >
                  <ImagePlus className="h-5 w-5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-primary hover:bg-primary/10"
                  disabled={!isConnected}
                >
                  <AtSign className="h-5 w-5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-primary hover:bg-primary/10"
                  disabled={!isConnected}
                >
                  <Smile className="h-5 w-5" />
                </Button>
              </div>

              <Button
                onClick={handleSubmit}
                disabled={!isConnected || !content.trim()}
                className="px-6"
              >
                Post
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
