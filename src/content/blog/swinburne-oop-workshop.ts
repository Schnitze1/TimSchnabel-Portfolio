import { definePost } from './types';

export const post = definePost({
  slug: 'swinburne-oop-workshop',
  title: 'Swinburne Programming Club: Introduction to Object Oriented Programming Workshop',
  subtitle: 'A reflection on OOP through a C# event-location update example',
  description: 'The Swinburne Programming Club workshop connects core object oriented programming ideas with a practical C# event-location update example.',
  date: '2024-05-06',
  displayDate: '6 May 2024',
  event: 'Swinburne Programming Club: Introduction to Object Oriented Programming Workshop',
  organization: 'Swinburne Programming Club',
  category: 'Engineering',
  image: '/assets/blog/swinburne-oop-workshop/01.webp',
  imageAlt: 'Swinburne Programming Club Object Oriented Programming workshop poster',
  imageCaption: 'Swinburne Programming Club workshop poster supplied by Timothy.',
  body: `
The C# event-location update on the Swinburne Programming Club poster caught my attention because it is such an ordinary programming problem. A venue changes, and the software needs to show the new room without the rest of the event details becoming a scattered editing job. That small example gives the club's Introduction to Object Oriented Programming workshop a useful centre. The workshop took place at 2:30PM on 6 May 2024 in BA201 at Swinburne University of Technology.

Classes matter here because an event can be treated as one thing with related data and behaviour. Data abstraction lets me focus on what an event needs to do, rather than every detail of how it does it. Encapsulation and information hiding then set a boundary around the location update. I find that boundary useful because other code can ask for a change through a clear operation instead of reaching into the object's storage and hoping nothing else depends on it.

Inheritance and polymorphism add a different kind of flexibility. If a club meeting and a workshop share event behaviour, a common event type can hold what they share while each subtype handles its own details. Code that displays or updates events can then work through that shared type. I would still be careful with inheritance: it helps when the relationship is genuine, but a deep hierarchy can make a simple room change harder to follow than a small class.

The location example keeps those ideas close to a result I can picture. It gives abstraction a job, gives encapsulation something to protect, and shows why a shared interface can be more useful than repeated special cases. Thank you to Swinburne Programming Club for putting an introductory workshop around a concrete C# scenario. I would rather start with that kind of modest example than memorize the terminology and struggle to see where it belongs.
  `,
});
