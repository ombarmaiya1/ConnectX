export const techStack = [
    'HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Express',
    'MongoDB', 'SQL', 'Python', 'Java', 'TypeScript', 'Vue',
    'Angular', 'Django', 'Flask', 'PostgreSQL', 'Redis', 'Docker',
    'AWS', 'Git'
];

export const roles = ['Frontend', 'Backend', 'Full-Stack'];

export const mockUsers = [
    {
        id: 1,
        name: 'Sarah Chen',
        role: 'Frontend',
        avatar: '👩‍💻',
        skills: ['React', 'TypeScript', 'CSS'],
        availability: 'Hackathon',
        location: 'San Francisco',
        bio: 'Passionate about creating beautiful UIs. Always looking for exciting projects!',
        github: 'sarahchen',
        linkedin: 'sarahchen',
        projects: ['E-commerce Platform', 'Design System'],
        connected: false,
        online: true
    },
    {
        id: 2,
        name: 'Alex Kumar',
        role: 'Backend',
        avatar: '👨‍💻',
        skills: ['Node.js', 'MongoDB', 'Python'],
        availability: 'Project',
        location: 'New York',
        bio: 'Backend architect with 5+ years experience. Love building scalable systems.',
        github: 'alexkumar',
        linkedin: 'alexkumar',
        projects: ['API Gateway', 'Microservices Platform'],
        connected: false,
        online: true
    },
    {
        id: 3,
        name: 'Emma Wilson',
        role: 'Full-Stack',
        avatar: '👩‍💼',
        skills: ['React', 'Node.js', 'SQL'],
        availability: 'Startup',
        location: 'Austin',
        bio: 'Full-stack developer & startup enthusiast. Let\'s build something amazing!',
        github: 'emmawilson',
        linkedin: 'emmawilson',
        projects: ['SaaS Dashboard', 'Mobile App'],
        connected: false,
        online: false
    },
    {
        id: 4,
        name: 'James Lee',
        role: 'Frontend',
        avatar: '👨‍💼',
        skills: ['Vue', 'JavaScript', 'HTML'],
        availability: 'Hackathon',
        location: 'Seattle',
        bio: 'Frontend wizard specializing in Vue.js and modern web animations.',
        github: 'jameslee',
        linkedin: 'jameslee',
        projects: ['Animation Library', 'Portfolio Builder'],
        connected: false,
        online: true
    },
    {
        id: 5,
        name: 'Maya Patel',
        role: 'Backend',
        avatar: '👩‍🔬',
        skills: ['Python', 'Django', 'SQL'],
        availability: 'Project',
        location: 'Boston',
        bio: 'Python expert | ML enthusiast | Open source contributor',
        github: 'mayapatel',
        linkedin: 'mayapatel',
        projects: ['ML Pipeline', 'Data Platform'],
        connected: false,
        online: true
    },
    {
        id: 6,
        name: 'David Park',
        role: 'Full-Stack',
        avatar: '👨‍🎓',
        skills: ['Angular', 'Express', 'MongoDB'],
        availability: 'Learning',
        location: 'Chicago',
        bio: 'Always learning, always building. Open to collaborations!',
        github: 'davidpark',
        linkedin: 'davidpark',
        projects: ['Blog Platform', 'Task Manager'],
        connected: false,
        online: false
    }
];

export const mockProjects = [
    {
        id: 1,
        title: 'AI Code Review Tool',
        description: 'Building an ML-powered code review assistant that helps developers write better code',
        skills: ['Python', 'React', 'ML'],
        teamSize: 3,
        maxTeam: 5,
        urgent: true,
        creator: 'Sarah Chen',
        members: ['Sarah Chen', 'Alex Kumar', 'Maya Patel']
    },
    {
        id: 2,
        title: 'Open Source CMS',
        description: 'Modern content management system built with the latest technologies',
        skills: ['Node.js', 'Vue', 'MongoDB'],
        teamSize: 2,
        maxTeam: 4,
        urgent: false,
        creator: 'James Lee',
        members: ['James Lee', 'David Park']
    },
    {
        id: 3,
        title: 'Dev Portfolio Builder',
        description: 'Create stunning developer portfolios in minutes with our drag-and-drop builder',
        skills: ['React', 'TypeScript', 'CSS'],
        teamSize: 4,
        maxTeam: 5,
        urgent: false,
        creator: 'Emma Wilson',
        members: ['Emma Wilson', 'Sarah Chen', 'James Lee', 'Alex Kumar']
    },
    {
        id: 4,
        title: 'Real-time Collab Editor',
        description: 'Google Docs for code - collaborate in real-time with your team',
        skills: ['WebSocket', 'Node.js', 'React'],
        teamSize: 1,
        maxTeam: 3,
        urgent: true,
        creator: 'Alex Kumar',
        members: ['Alex Kumar']
    }
];

export const mockHackathons = [
    {
        id: 1,
        name: 'AI Hack 2025',
        date: '2025-01-15',
        days: 18,
        participants: 2500,
        prize: '$50,000',
        description: 'Build the next generation of AI-powered applications',
        registered: false
    },
    {
        id: 2,
        name: 'Web3 Summit',
        date: '2025-02-01',
        days: 35,
        participants: 1800,
        prize: '$30,000',
        description: 'Decentralized apps for the future',
        registered: false
    },
    {
        id: 3,
        name: 'Green Tech Challenge',
        date: '2025-01-25',
        days: 28,
        participants: 3200,
        prize: '$75,000',
        description: 'Technology for a sustainable future',
        registered: false
    }
];

export const mockPosts = [
    {
        id: 1,
        author: 'Sarah Chen',
        avatar: '👩‍💻',
        time: '2h ago',
        content: 'Looking for a backend dev to join my ML project! Need expertise in Python and FastAPI. 🚀',
        likes: 24,
        comments: 8,
        liked: false
    },
    {
        id: 2,
        author: 'Alex Kumar',
        avatar: '👨‍💻',
        time: '4h ago',
        content: 'Just deployed my first microservices architecture! Happy to mentor anyone interested in learning.',
        likes: 56,
        comments: 12,
        liked: false
    },
    {
        id: 3,
        author: 'Emma Wilson',
        avatar: '👩‍💼',
        time: '6h ago',
        content: 'Who else is joining the AI Hack 2025? Let\'s team up! Looking for frontend + ML engineers.',
        likes: 38,
        comments: 15,
        liked: false
    }
];

export const mockChats = [
    {
        id: 1,
        name: 'Sarah Chen',
        avatar: '👩‍💻',
        lastMessage: 'Sure! Let\'s discuss the project',
        time: '10:30 AM',
        unread: 2,
        online: true,
        messages: [
            { id: 1, text: 'Hey! Saw your profile', sender: 'them', time: '10:15 AM' },
            { id: 2, text: 'Hi! Thanks for connecting!', sender: 'me', time: '10:20 AM' },
            { id: 3, text: 'Sure! Let\'s discuss the project', sender: 'them', time: '10:30 AM' }
        ]
    },
    {
        id: 2,
        name: 'Alex Kumar',
        avatar: '👨‍💻',
        lastMessage: 'Thanks for connecting!',
        time: '9:15 AM',
        unread: 0,
        online: true,
        messages: [
            { id: 1, text: 'Great to connect!', sender: 'them', time: '9:00 AM' },
            { id: 2, text: 'Thanks for connecting!', sender: 'them', time: '9:15 AM' }
        ]
    },
    {
        id: 3,
        name: 'Emma Wilson',
        avatar: '👩‍💼',
        lastMessage: 'Great idea!',
        time: 'Yesterday',
        unread: 1,
        online: false,
        messages: [
            { id: 1, text: 'What do you think about the hackathon?', sender: 'me', time: 'Yesterday' },
            { id: 2, text: 'Great idea!', sender: 'them', time: 'Yesterday' }
        ]
    }
];
