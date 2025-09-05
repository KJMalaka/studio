'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ThumbsDown, ThumbsUp } from 'lucide-react';
import type { Proposal } from '@/lib/types';

const proposals: Proposal[] = [
  {
    id: 1,
    title: 'Purchase a new baling machine for the Soweto cooperative',
    description: 'This proposal allocates 500,000 UBU from the community fund to purchase a new, more efficient baling machine. This will increase processing capacity by 40%.',
    status: 'Active',
    votesFor: 72,
    votesAgainst: 13,
    endDate: '2024-12-15',
  },
  {
    id: 2,
    title: 'Expand collection routes to include the Diepkloof area',
    description: 'We propose expanding our waste collection services to Diepkloof Zone 3, onboarding an estimated 50 new waste pickers and increasing our monthly collection volume.',
    status: 'Active',
    votesFor: 88,
    votesAgainst: 5,
    endDate: '2024-12-20',
  },
  {
    id: 3,
    title: 'Partner with a local school for a recycling education program',
    description: 'This proposal seeks to establish a partnership with Orlando High School to educate students on proper recycling and waste separation.',
    status: 'Passed',
    votesFor: 95,
    votesAgainst: 2,
    endDate: '2024-11-30',
  },
];

export default function Governance() {
  const calculateVotePercentage = (proposal: Proposal) => {
    const totalVotes = proposal.votesFor + proposal.votesAgainst;
    if (totalVotes === 0) return { for: 0, against: 0 };
    return {
      for: (proposal.votesFor / totalVotes) * 100,
      against: (proposal.votesAgainst / totalVotes) * 100,
    };
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <h2 className="font-headline text-3xl font-semibold">
          Community Governance
        </h2>
        <Button>Create New Proposal</Button>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {proposals.map((proposal) => {
          const percentages = calculateVotePercentage(proposal);
          return (
            <Card key={proposal.id} className="flex flex-col">
              <CardHeader>
                <CardTitle className="font-headline">{proposal.title}</CardTitle>
                <CardDescription>
                  Status: {proposal.status} | Ends: {proposal.endDate}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <p className="text-muted-foreground">{proposal.description}</p>
                <div className="mt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                        <span className="font-medium text-primary">For ({proposal.votesFor})</span>
                        <span className="font-medium text-destructive">Against ({proposal.votesAgainst})</span>
                    </div>
                    <Progress value={percentages.for} className="h-2" />
                </div>
              </CardContent>
              <CardFooter>
                {proposal.status === 'Active' ? (
                  <div className="flex w-full gap-4">
                    <Button variant="outline" className="w-full">
                      <ThumbsUp className="mr-2 h-4 w-4" /> Vote For
                    </Button>
                    <Button variant="outline" className="w-full">
                      <ThumbsDown className="mr-2 h-4 w-4" /> Vote Against
                    </Button>
                  </div>
                ) : (
                  <p className="w-full text-center font-semibold text-muted-foreground">
                    Voting has ended.
                  </p>
                )}
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
