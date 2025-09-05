'use client';
import type { Proposal } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Check, Info, Vote as VoteIcon, X } from 'lucide-react';
import { Badge } from '../ui/badge';
import { differenceInDays, parseISO } from 'date-fns';

interface GovernanceViewProps {
  proposals: Proposal[];
  handleVote: (proposalId: number, vote: 'for' | 'against') => void;
}

const GovernanceView = ({ proposals, handleVote }: GovernanceViewProps) => {

  const getStatusBadge = (status: Proposal['status']) => {
    switch (status) {
      case 'Active':
        return <Badge variant="secondary" className="bg-blue-100 text-blue-800">Active</Badge>;
      case 'Passed':
        return <Badge variant="secondary" className="bg-green-100 text-green-800">Passed</Badge>;
      case 'Failed':
        return <Badge variant="destructive">Failed</Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  const getDaysLeft = (endDate: string) => {
    const days = differenceInDays(parseISO(endDate), new Date());
    if (days < 0) return 'Ended';
    return `${days} days left`;
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-foreground font-headline">Governance</h2>
        <p className="text-muted-foreground">Vote on proposals to shape our future.</p>
      </div>

      <div className="space-y-4">
        {proposals.map(proposal => {
          const totalVotes = proposal.votesFor + proposal.votesAgainst;
          const forPercentage = totalVotes > 0 ? (proposal.votesFor / totalVotes) * 100 : 0;
          const againstPercentage = totalVotes > 0 ? (proposal.votesAgainst / totalVotes) * 100 : 0;
          
          return (
            <Card key={proposal.id} className="overflow-hidden">
              <CardHeader>
                <div className="flex justify-between items-start gap-2">
                    <CardTitle className="text-xl font-headline">{proposal.title}</CardTitle>
                    {getStatusBadge(proposal.status)}
                </div>
                <CardDescription className="flex items-center gap-2 pt-2">
                    <Info size={14} />
                    {proposal.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                    <div className="flex justify-between mb-2 text-sm">
                        <span className="font-medium text-green-600">For ({proposal.votesFor})</span>
                        <span className="font-medium text-red-600">Against ({proposal.votesAgainst})</span>
                    </div>
                    <Progress value={forPercentage} className="h-3 [&>div]:bg-green-500" />
                </div>
                
                {proposal.status === 'Active' && (
                    <>
                    {proposal.userVote ? (
                         <div className="text-center p-2 rounded-md bg-muted text-muted-foreground">
                            You voted <span className={`font-bold ${proposal.userVote === 'for' ? 'text-green-600' : 'text-red-600'}`}>{proposal.userVote.toUpperCase()}</span>
                        </div>
                    ) : (
                        <div className="grid grid-cols-2 gap-3">
                            <Button onClick={() => handleVote(proposal.id, 'for')} variant="outline" className="border-green-500 text-green-600 hover:bg-green-50 hover:text-green-700">
                                <Check size={16} className="mr-2"/> Vote For
                            </Button>
                            <Button onClick={() => handleVote(proposal.id, 'against')} variant="outline" className="border-red-500 text-red-600 hover:bg-red-50 hover:text-red-700">
                                <X size={16} className="mr-2"/> Vote Against
                            </Button>
                        </div>
                    )}
                    </>
                )}
                
                <div className="text-center text-xs text-muted-foreground mt-4">
                    {proposal.status === 'Active' ? getDaysLeft(proposal.endDate) : `Voting ended on ${new Date(proposal.endDate).toLocaleDateString()}`}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  );
};

export default GovernanceView;
