import { useState, useEffect, useMemo } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Loader2, Trophy } from "lucide-react";
import { fetchAllLeagues, fetchSeasonBadges } from "@/services/api";
import { SearchBar } from "@/components/SearchBar";
import { SportFilter } from "@/components/SportsFilter";
import { LeagueCard } from "@/components/LeagueCard";
import { BadgeModal } from "@/components/BadgeModal";
import type { League } from "@/types/league";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedSport, setSelectedSport] = useState("all");
    const [selectedLeague, setSelectedLeague] = useState<League | null>(null);
    const [showBadgeModal, setShowBadgeModal] = useState(false);
    const { toast } = useToast();
    const queryClient = useQueryClient();

    // Fetch all leagues
    const { data: leaguesData, isLoading: isLoadingLeagues, error: leaguesError } = useQuery({
        queryKey: ['leagues'],
        queryFn: fetchAllLeagues,
    });

    // Fetch season badges for selected league
    const { data: seasonsData, isLoading: isLoadingSeasons } = useQuery({
        queryKey: ['seasons', selectedLeague?.idLeague],
        queryFn: () => fetchSeasonBadges(selectedLeague!.idLeague),
        enabled: !!selectedLeague,
    });

    // Extract unique sports for filter
    const sports = useMemo(() => {
        if (!leaguesData?.leagues) return [];
        const uniqueSports = [...new Set(leaguesData.leagues.map(league => league.strSport))];
        return uniqueSports.sort();
    }, [leaguesData]);

    // Filter leagues based on search and sport selection
    const filteredLeagues = useMemo(() => {
        if (!leaguesData?.leagues) return [];

        return leaguesData.leagues.filter(league => {
            const matchesSearch = league.strLeague.toLowerCase().includes(searchTerm.toLowerCase()) ||
                league.strLeagueAlternate.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesSport = selectedSport === "all" || league.strSport === selectedSport;

            return matchesSearch && matchesSport;
        });
    }, [leaguesData, searchTerm, selectedSport]);

    const handleLeagueClick = (league: League) => {
        setSelectedLeague(league);
        setShowBadgeModal(true);
    };

    const handleCloseModal = () => {
        setShowBadgeModal(false);
        setSelectedLeague(null);
    };

    const handleLeagueHover = (leagueId: string) => {
        queryClient.prefetchQuery({
            queryKey: ['seasons', leagueId],
            queryFn: () => fetchSeasonBadges(leagueId),
            staleTime: 5 * 60 * 1000, // 5 minutes
        });
    };

    useEffect(() => {
        if (leaguesError) {
            toast({
                title: "Error",
                description: "Failed to load leagues. Please try again.",
                variant: "destructive",
            });
        }
    }, [leaguesError, toast]);

    if (isLoadingLeagues) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-background">
                <div className="text-center">
                    <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
                    <p className="text-lg text-muted-foreground">Loading leagues...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <header className="bg-card border-b border-border shadow-sm">
                <div className="container mx-auto px-4 py-6">
                    <div className="flex items-center justify-center mb-6">
                        <Trophy className="h-8 w-8 text-primary mr-3" />
                        <h1 className="text-3xl font-bold text-foreground">Sports Leagues</h1>
                    </div>

                    {/* Filters */}
                    <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
                        <SearchBar
                            value={searchTerm}
                            onChange={setSearchTerm}
                            placeholder="Search leagues..."
                        />
                        <SportFilter
                            sports={sports}
                            selectedSport={selectedSport}
                            onSportChange={setSelectedSport}
                        />
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="container mx-auto px-4 py-8">
                {/* Results Summary */}
                <div className="mb-6">
                    <p className="text-muted-foreground">
                        Showing {filteredLeagues.length} league{filteredLeagues.length !== 1 ? 's' : ''}
                        {searchTerm && ` matching "${searchTerm}"`}
                        {selectedSport !== "all" && ` in ${selectedSport}`}
                    </p>
                </div>

                {/* Leagues Grid */}
                {filteredLeagues.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filteredLeagues.map((league) => (
                            <LeagueCard
                                key={league.idLeague}
                                league={league}
                                onClick={handleLeagueClick}
                                onHover={handleLeagueHover}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12">
                        <p className="text-lg text-muted-foreground mb-2">No leagues found</p>
                        <p className="text-sm text-muted-foreground">
                            Try adjusting your search or filter criteria
                        </p>
                    </div>
                )}
            </main>

            {/* Badge Modal */}
            <BadgeModal
                league={selectedLeague}
                seasons={seasonsData?.seasons || []}
                isLoading={isLoadingSeasons}
                isOpen={showBadgeModal}
                onClose={handleCloseModal}
            />
        </div>
    );
};

export default Index;