import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Loader2 } from "lucide-react";
import { Season, League } from "@/types/league";

interface BadgeModalProps {
    league: League | null;
    seasons: Season[];
    isLoading: boolean;
    isOpen: boolean;
    onClose: () => void;
}

export function BadgeModal({ league, seasons, isLoading, isOpen, onClose }: BadgeModalProps) {
    if (!league) return null;

    const validSeasons = seasons.filter(season => season.strBadge);

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto bg-background border-border">
                <DialogHeader>
                    <DialogTitle className="text-xl font-bold text-foreground">
                        Season Badges - {league.strLeague}
                    </DialogTitle>
                    <Badge className="w-fit bg-sports-field text-white">
                        {league.strSport}
                    </Badge>
                </DialogHeader>

                <div className="mt-6">
                    {isLoading ? (
                        <div className="flex items-center justify-center py-12">
                            <Loader2 className="h-8 w-8 animate-spin text-primary" />
                            <span className="ml-2 text-muted-foreground">Loading badges...</span>
                        </div>
                    ) : validSeasons.length > 0 ? (
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                            {validSeasons.map((season, index) => (
                                <div
                                    key={`${season.strSeason}-${index}`}
                                    className="flex flex-col items-center p-3 rounded-lg bg-card border border-border hover:shadow-md transition-shadow"
                                >
                                    <img
                                        src={season.strBadge!}
                                        alt={`${league.strLeague} ${season.strSeason}`}
                                        className="w-16 h-16 object-contain mb-2"
                                        onError={(e) => {
                                            e.currentTarget.style.display = 'none';
                                        }}
                                    />
                                    <span className="text-xs text-center text-muted-foreground font-medium">
                                        {season.strSeason}
                                    </span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12">
                            <p className="text-muted-foreground">No season badges available for this league.</p>
                        </div>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    );
}