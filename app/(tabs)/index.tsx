import { Image, ScrollView, Text, View , ActivityIndicator, FlatList } from "react-native";
import { images } from "@/constants/images";
import { icons } from "@/constants/icons";
import { useRouter } from "expo-router";
import useFetch from "../services/usefetch";
import { fetchMovies } from "@/app/services/api";
import { getTrendingMovies } from "../services/appwrite";
import * as Sentry from "@sentry/react-native";
import SearchBar from "@/components/SearchBar";
import Moviecard from "@/components/Moviecard";
import TrendingCard from "@/components/TrendingCard";

Sentry.init({
  dsn: "https://a1d4bf1143a310b5c6600b2aa3a3e0e5@o4509871248441344.ingest.us.sentry.io/4509871262924800",
  // Adds more context data to events (IP address, cookies, user, etc.)
  // For more information, visit: https://docs.sentry.io/platforms/react-native/data-management/data-collected/
  sendDefaultPii: true,
  // Set tracesSampleRate to 1.0 to capture 100% of transactions for tracing.
  // We recommend adjusting this value in production.
  tracesSampleRate: 1.0,
  // profilesSampleRate is relative to tracesSampleRate.
  // Here, we'll capture profiles for 100% of transactions.
  profilesSampleRate: 1.0,
});


export default function index() {
 
  
  const router = useRouter();

  const {
    data: trendingMovies,
    loading: trendingLoading,
    error: trendingError,

  }= useFetch(getTrendingMovies);

  const {
    data:movies , 
    loading: moviesLoading, 
    error: moviesError } = useFetch(() => fetchMovies({
    query : ""
  }))
  return (
    <View className="flex-1 bg-secondary">
      <Image source={images.bg} className="absolute w-full   z-0" resizeMode="cover" />


      <ScrollView
        className="flex-1 px-5"
        style={{ flex: 1 }} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ flexGrow: 1, paddingBottom: 800 }}>
        <Image source={icons.logo} className="w-12 h-10 mt-20 mb-5 mx-auto" />

         
          {moviesLoading || trendingLoading ? (
             <ActivityIndicator 
                size="large"
                color="#0000ff"
                className="mt-10 self-center"
                />
          ) : moviesError || trendingError ? (
            <Text className="">
             Error:  {moviesError?.message ||trendingError?.message}
            </Text>
          ): (
             <View className="flex-1 mt-5">
              <SearchBar
          onPress= {() => router.push("../search")}
          placeholder="Search for movies"
               />
                 {trendingMovies && (
              <View className="mt-10">
                <Text className="text-lg text-white font-bold mb-3">
                  Trending Movies
                </Text>
                <FlatList
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  className="mb-4 mt-3"
                  data={trendingMovies}
                  contentContainerStyle={{
                    gap: 26,
                  }}
                  renderItem={({ item, index }) => (
                    <TrendingCard movie={item} index={index} />
                  )}
                  keyExtractor={(item) => item.movie_id.toString()}
                  ItemSeparatorComponent={() => <View className="w-4" />}
                />
              </View>
            )}
               <>
               <Text className="text-lg text-white font-bold mt-5 mb-3 ">latest movies</Text>

              <FlatList
                data={movies}
                renderItem={({ item }) => (
                  <Moviecard
                  {...item}
                  />
                    
                )}
                keyExtractor={(item) => item.id
                  .toString()}
                  numColumns={3}
                  nestedScrollEnabled={true}
                    columnWrapperStyle={{
                      justifyContent: "flex-start",
                      gap:20,
                      paddingRight:5,
                      marginBottom:10
                    }}
                    className="mt-2 pb-32"
                      scrollEnabled={false}   

                 
            
              />
               </>
             </View>
          )}

         <View className="flex-1 mt-5">
           
           
          </View>
      </ScrollView>
    </View>
  );
}; 


