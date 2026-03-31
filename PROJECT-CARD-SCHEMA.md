# Project card schema example

Use the new optional fields below when you want richer project cards.
The existing `href` and `tags` fields still work, so older entries do not need to be rewritten immediately.

```ts
{
  title: "Travel Planner Mobile App",
  description: "A mobile trip planning app with itinerary management and booking flows.",
  image: "/assets/projects/travel-planner-mobile-app.png",
  href: null,
  tags: ["React Native", "Firebase", "Maps API"],
  categories: ["Mobile", "Business"],

  detailTags: ["Travel", "Booking", "Mobile App"],
  stackTags: ["React Native", "TypeScript", "Firebase", "Google Maps"],
  overview: "Built a cross-platform travel app with live itinerary sync, route previews, and booking steps.",
  developmentDate: "Mar 2024",
  details: [
    "Created a reusable booking and itinerary flow for both platforms.",
    "Integrated maps, trip search, and saved favorites.",
    "Optimized performance for large lists and date-based itinerary screens."
  ],
  rating: 4.5,
  links: [
    {
      label: "Android",
      url: "https://play.google.com/store/apps/details?id=com.example.travel",
      platform: "Android"
    },
    {
      label: "iOS",
      url: "https://apps.apple.com/us/app/example-travel/id123456789",
      platform: "iOS"
    }
  ]
}
```

## Notes

- If `links` exists, the card renders one button for each valid URL.
- If there is no `href` and no valid `links`, no link button is shown.
- `detailTags` are used for the detail-category filter.
- `stackTags` are used for the core-tech filter.
- The `More` button expands `overview`, `details`, and the full tag groups.
- `developmentDate` is optional. Use short values like `Mar 2024`, `Oct 2021`, or `Q4 2023` to keep the card compact.
- `rating` is optional. Use any value from `0.5` to `5` in half-step increments, or omit it entirely when no stars should be shown.
