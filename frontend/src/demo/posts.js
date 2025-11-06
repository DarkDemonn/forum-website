const demoPosts = [
  {
    _id: 'p1',
    title: 'How to design modern discussion UX',
    content: 'A short primer on building modern discussion experiences: use clear affordances, good spacing, readable type, and fast reactions.',
    authorName: 'Ayesha',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    comments: [
      { _id: 'c1', content: 'Great starting points!', authorName: 'Bilal' }
    ],
    likes: ['u1','u2'],
    tags: ['UX','Design']
  },
  {
    _id: 'p2',
    title: 'React + Tailwind: Quick starter tips',
    content: 'Some pragmatic tips when using React with Tailwind for fast UI development and consistent design.',
    authorName: 'Sadia',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString(),
    comments: [],
    likes: [],
    tags: ['React','Tailwind']
  },
  {
    _id: 'p3',
    title: 'Showcase: Tiny forum built with Node & MongoDB',
    content: 'This demo shows how to structure the API and models for a discussion forum. Try creating posts and comments!',
    authorName: 'Admin',
    createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    comments: [
      { _id: 'c2', content: 'Nicely done, thanks for sharing.', authorName: 'Faraz' }
    ],
    likes: ['u3'],
    tags: ['Demo','Backend']
  }
]

export default demoPosts
