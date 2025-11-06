import EventCard from "@/components/EventCard";
import ExploreBtn from "@/components/ExploreBtn";

const events = [
  {
    image: "/images/event1.png",
    title: "Event 1",
    slug: "event-1",
    location: "location-1",
    date: "Date-1",
    time: "Time-1",
  },
  {
    image: "/images/event2.png",
    title: "Event 2",
    slug: "event-2",
    location: "location-2",
  },
  {
    image: "/images/event3.png",
    title: "Event 3",
    slug: "event-3",
    location: "location-3",
  },
  {
    image: "/images/event4.png",
    title: "Event 4",
    slug: "event-4",
    location: "location-4",
  },
  {
    image: "/images/event5.png",
    title: "Event 5",
    slug: "event-5",
    location: "location-5",
  },
];

const Page = () => {
  return (
    <section>
      <h1 className="text-center">
        The Hub for Every dev <br /> Event You Can't Miss
      </h1>
      <p className="text-center mt-5">
        Hackatons, Meetups, and Conferences, All in One Place
      </p>
      <ExploreBtn />

      <div className="mt-20 space-y-7">
        <h3>Featured Events</h3>
        <ul className="events">
          {events.map((event) => (
            <li>
              <EventCard {...event} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Page;
