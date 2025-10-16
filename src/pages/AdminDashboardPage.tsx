import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

export function AdminDashboardPage() {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="container mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Play className="h-6 w-6" />
              <span>AdminDashboardPage</span>
            </CardTitle>
            <CardDescription>
              This page is under construction
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              The AdminDashboardPage component will be implemented soon.
            </p>
            <Button className="mt-4">
              Go Back
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
