"use client";

import * as React from "react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { generateDialogueAction } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Bot, Loader2, Send, User } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const characters = [
  { id: "character-1", name: "Bima" },
  { id: "character-2", name: "Cyra" },
  { id: "character-3", name: "Astra" },
];

export function Characters() {
  const { toast } = useToast();
  const [selectedCharacter, setSelectedCharacter] = React.useState(characters[0]);
  const [topic, setTopic] = React.useState("");
  const [userName, setUserName] = React.useState("");
  const [dialogue, setDialogue] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(false);
  const selectedCharacterImage = PlaceHolderImages.find(img => img.id === selectedCharacter.id);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!topic.trim() || !userName.trim()) {
      toast({
        title: "Input Required",
        description: "Please enter your name and a topic.",
        variant: "destructive",
      });
      return;
    }
    setIsLoading(true);
    setDialogue("");
    const result = await generateDialogueAction({
      characterName: selectedCharacter.name,
      topic,
      userHistory: `User named ${userName} is interacting with the character.`,
    });
    setIsLoading(false);
    if (result.error) {
      toast({
        title: "Error",
        description: result.dialogue,
        variant: "destructive",
      });
    } else {
      setDialogue(result.dialogue);
    }
  };

  return (
    <section id="characters" className="w-full py-12 md:py-24 lg:py-32 bg-card">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">AI Avatars</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Meet Our Digital Guides</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Our AI-powered characters are here to help. Select a guide and ask them anything about Rupa Wallet.
            </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-start">
            <div className="flex flex-col items-center gap-4">
                {selectedCharacterImage && (
                <div className="w-full max-w-sm aspect-[3/4] rounded-xl overflow-hidden shadow-2xl bg-muted">
                    <Image
                        src={selectedCharacterImage.imageUrl}
                        alt={selectedCharacterImage.description}
                        width={600}
                        height={800}
                        className="object-cover w-full h-full"
                        data-ai-hint={selectedCharacterImage.imageHint}
                        priority
                    />
                </div>
                )}
                <div className="flex gap-2 p-2 bg-muted rounded-xl">
                    {characters.map((char) => (
                        <Button
                        key={char.id}
                        variant={selectedCharacter.id === char.id ? "default" : "ghost"}
                        onClick={() => setSelectedCharacter(char)}
                        className="transition-all"
                        >
                        {char.name}
                        </Button>
                    ))}
                </div>
            </div>

            <Card className="w-full">
                <CardHeader>
                    <CardTitle>Chat with {selectedCharacter.name}</CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <Input
                        placeholder="Your Name"
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                        aria-label="Your Name"
                        />
                        <div className="flex gap-2">
                        <Input
                            placeholder="e.g., 'How secure are my funds?'"
                            value={topic}
                            onChange={(e) => setTopic(e.target.value)}
                            aria-label="Topic to discuss"
                        />
                        <Button type="submit" size="icon" disabled={isLoading} aria-label="Send message">
                            {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                        </Button>
                        </div>
                    </form>
                    <div className="mt-6 space-y-4">
                        {topic && userName && (
                            <div className="flex items-start gap-3 justify-end">
                                <div className="bg-primary text-primary-foreground p-3 rounded-lg rounded-br-none max-w-sm">
                                    <p className="text-sm">{topic}</p>
                                </div>
                                <div className="bg-muted rounded-full p-2">
                                  <User className="w-5 h-5"/>
                                </div>
                            </div>
                        )}
                        {isLoading && (
                            <div className="flex items-start gap-3">
                                <div className="bg-muted rounded-full p-2">
                                  <Bot className="w-5 h-5"/>
                                </div>
                                <div className="bg-muted p-3 rounded-lg rounded-bl-none max-w-sm">
                                    <div className="flex items-center gap-2">
                                        <Loader2 className="h-4 w-4 animate-spin" />
                                        <p className="text-sm text-muted-foreground">Thinking...</p>
                                    </div>
                                </div>
                            </div>
                        )}
                        {dialogue && (
                            <div className="flex items-start gap-3">
                                <div className="bg-muted rounded-full p-2">
                                  <Bot className="w-5 h-5"/>
                                </div>
                                <div className="bg-muted p-3 rounded-lg rounded-bl-none max-w-sm">
                                    <p className="text-sm">{dialogue}</p>
                                </div>
                            </div>
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </section>
  );
}
