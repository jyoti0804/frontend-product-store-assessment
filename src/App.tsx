import { useState } from "react";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from './components/theme-provider'; 
import { Provider } from 'react-redux';
import store from './redux/store'; 
import { BrowserRouter as Router } from "react-router-dom";
import { AppRoutes } from './routes';

const queryClient = new QueryClient();

function App() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchTerm, setSearchTerm] = useState<string>("");

  const categories = ["All", "Men's clothing", "Jewelery", "Electronics", "Women's clothing"];

  return (
    <Provider store={store}>
      <ThemeProvider defaultTheme="light" storageKey="vite-ui-theme">
        <QueryClientProvider client={queryClient}>
          <Router>
            <AppRoutes
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              categories={categories}
            />
          </Router>
        </QueryClientProvider>
      </ThemeProvider>
    </Provider>
  );
}

export default App;
