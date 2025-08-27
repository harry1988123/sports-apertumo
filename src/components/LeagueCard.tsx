import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { League } from "@/types/league";

interface LeagueCardProps {
    league: League;
    onClick: (league: League) => void;
    onHover?: (leagueId: string) => void;
}

export function LeagueCard({ league, onClick, onHover }: LeagueCardProps) {
    const getSportColor = (sport: string) => {
        switch (sport.toLowerCase()) {
            case 'soccer':
                return 'bg-sports-field text-white';
            case 'basketball':
                return 'bg-sports-accent text-white';
            case 'motorsport':
                return 'bg-destructive text-white';
            case 'ice hockey':
                return 'bg-primary text-white';
            case 'american football':
                return 'bg-secondary text-secondary-foreground';
            default:
                return 'bg-muted text-muted-foreground';
        }
    };

    return (
        <Card
            className="group cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1 bg-card border-border"
            onClick={() => onClick(league)}
            onMouseEnter={() => onHover?.(league.idLeague)}
        >
            <CardContent className="p-6">
                <div className="space-y-4">
                    <div className="flex items-start justify-between">
                        <div className="space-y-1 flex-1">
                            <h3 className="font-semibold text-lg leading-tight text-card-foreground group-hover:text-primary transition-colors">
                                {league.strLeague}
                            </h3>
                            {league.strLeagueAlternate && (
                                <p className="text-sm text-muted-foreground line-clamp-2">
                                    {league.strLeagueAlternate}
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="flex items-center justify-between">
                        <Badge className={getSportColor(league.strSport)}>
                            {league.strSport}
                        </Badge>
                        <div className="text-xs text-muted-foreground">
                            Click for badges
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}