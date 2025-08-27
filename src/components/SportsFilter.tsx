import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

interface SportFilterProps {
    sports: string[];
    selectedSport: string;
    onSportChange: (sport: string) => void;
}

export function SportFilter({ sports, selectedSport, onSportChange }: SportFilterProps) {
    return (
        <Select value={selectedSport} onValueChange={onSportChange}>
            <SelectTrigger className="w-48 bg-background border-border">
                <SelectValue placeholder="Select sport" />
            </SelectTrigger>
            <SelectContent className="bg-popover border-border shadow-lg">
                <SelectItem value="all">All Sports</SelectItem>
                {sports.map((sport) => (
                    <SelectItem key={sport} value={sport}>
                        {sport}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    );
}