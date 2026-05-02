const fetchRestaurant = async () => {
  try {
    const response = await fetch(
      "https://cors-anywhere.herokuapp.com/https://api.yelp.com/v3/businesses/search?location=Fort%20Worth&term=restaurants&limit=20",
      {
        headers: {
          Authorization: `Bearer ${import.meta.env.VITE_YELP_API_KEY}`,
          accept: "application/json",
        },
      }
    );

    const data = await response.json();

    if (data.businesses && data.businesses.length > 0) {
      const random =
        data.businesses[Math.floor(Math.random() * data.businesses.length)];
      setRestaurant(random);
    } else {
      setRestaurant({ error: "No restaurants found" });
    }
  } catch (error) {
    console.error("Error finding restaurant:", error);
    setRestaurant({ error: "Finding restaurant failed" });
  }
};
