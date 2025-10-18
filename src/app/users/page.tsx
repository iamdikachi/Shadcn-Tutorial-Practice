import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import Link from 'next/link';

import React from 'react'



const UsersPage = () => {
 const user = {
   id: "728ed52f",
   name: "John Doe",
   role: "Senior Software Engineer",
   email: "john@example.com",
   phone: "+1 555-0123",
   location: "San Francisco",
   joinedDate: "Jan 2024",
   avatarUrl: "https://github.com/shadcn.png",
   skills: ["React", "TypeScript", "Next.js"],
 };

 const initials = user.name
   .split(" ")
   .map((n) => n[0])
   .join("")
   .toUpperCase();
  return (
    <div className="flex  items-center justify-center">
      <Card className="w-[400px] hover:shadow-lg transition-shadow">
        <CardHeader className="text-center">
          <Avatar className="h-24 w-24 mx-auto mb-4">
            <AvatarImage src={user.avatarUrl} alt={user.name}/>
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
          <CardTitle>{user.name}</CardTitle>
          <CardDescription>{user.role}</CardDescription>
          <div className="flex gap-2 justify-center mt-2">
            {user.skills.map((skill) => (
              <Badge key={skill} variant="secondary">{skill}</Badge>
            ))}
          </div>
        </CardHeader>
        <Separator />
        <CardContent className="pt-6">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">Email</p>
              <p className="font-medium">{user.email}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Phone</p>
              <p className="font-medium">{user.phone}3</p>
            </div>
            <div>
              <p className="text-muted-foreground">Location</p>
              <p className="font-medium">{user.location}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Joined</p>
              <p className="font-medium">{user.joinedDate}</p>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex gap-2">
          <Button asChild className="flex-1">
            <Link href={`/users/${user.id}`}>View Profile</Link>
          </Button>
          <Button variant="outline" className="flex-1">
            Message
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}

export default UsersPage

