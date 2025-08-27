# React + TypeScript + Vite

So created this project for apertumo as the take home assignment FE - Sports Leagues.

Here are below details about the project

    Builded the single page application (SPA) using React + TypeScript and Vite
    For data fetching using the Tanstack query.
    Using the shadcn component library for responsive UI.
    Tailwind css

Functionality

    Home page making the api call to load the data from this end point leagues data https://www.thesportsdb.com/api/v1/json/3/all_leagues.php
    Rendering the data to home page
    On click of league card making the another api for bages https://www.thesportsdb.com/api/v1/json/3/search_all_seasons.php?badge=1&id=4344
    Rendering the bages images.

Optimization

    Caching the api data and avoiding the duplicate api calls.
    On hover prefetching the bages data using the tanstack.

Techinical

Tanstack data fetching logic
```js

const { data: leaguesData, isloading: isLoadingLeagues, error: leaguesError } = useFetch({
    queryKey: ['leagues'],
    queryFn: fetchAllLeagues
})

const { data: seasonsData, isLoading: isLoadingSeasons } = useFetch({
    queryKey: ['seasons', selectedLeague?.idLeague],
    queryFn: () => fetchSeasonBadges(selectedLeague!.idLeague),
    enabled: !!selectedLeague
})

const handleLeagueHover = (leagueId:string) => {
    queryClient.prefetchQuery({
        queryKey: ['seasons', leagueId],
        queryFn: () => fetchSeasonBadges(leagueId),
        staleTime: 5 * 60 * 1000,
    })
}

const sports = useMemo(()=>{
    if(!leaguesData?.leagues) return [];
    const uniqueSports = [...new Set(leaguesData.leagues.map(leagues => leagues.strSports))];
    return uniqueSports.sort();
},[leaguesData])

const filterLeagues = useMemo(()=>{
    if(!leaguesData?.leagues) return [];

    return leaguesData.leagues.filter(league =>{
        const matchesSearch = leagues.strLeague.toLowerCase().includes(searchTerm.toLowerCase()) || league.strLeagueAlternate.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesSport = selectedSport === "all" || league.strSport === selectedSport;

        return matchesSearch && matchesSport;
    })
},[leaguesData, searchTerm, selectedSport])


```


![screenshot](screenshots/image.png)
![screenshot](screenshots/image2.png)
![screenshot](screenshots/image3.png)
![screenshot](screenshots/image4.png)
![screenshot](screenshots/image5.png)
![screenshot](screenshots/image6.png)


This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      ...tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      ...tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      ...tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
