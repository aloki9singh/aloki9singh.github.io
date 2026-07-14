import React, { useState, useEffect } from 'react';
import { Loader } from './Components/Loader';
import { Navbar } from './Components/Navbar';
import { Home } from './Components/Home';
import { About2 } from './Components/About2';
import Skills from './Components/Skills';
import Tools from './Components/Tools';
import ProjectContainer from './Components/ProjectComp';
import { GitStats } from './Components/GitStats';
import Contact from './Components/Contact';
import { Footer } from './Components/Footer';
import { AdminDashboard, ProjectLog } from './Components/AdminDashboard';
import { AnimatedBackground } from './Components/AnimatedBackground';

// Default initial data for Alok Singh redone to match the new schema
const DEFAULT_PROJECTS: ProjectLog[] = [
  {
    id: '1',
    name: 'Enterprise CRM Architecture & Optimization',
    badges: ['React', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'PM2', 'Postman'],
    description: 'Designed and engineered the end-to-end architecture, UI refinements, and performance tuning of GrowingPro Technologies\' internal enterprise CRM. Implemented complex database query optimization, transitioned WFH workflows seamlessly, and built server-side PM2 active process monitors.',
    date: 'Oct 2025 - Present',
    published: true,
    featured: true,
    category: 'Full Stack',
    githubUrl: 'https://github.com/aloki9singh',
    liveUrl: 'https://aloki9singh.github.io',
    order: 0
  },
  {
    id: '2',
    name: 'High-Performance Database Schema Tuning',
    badges: ['PostgreSQL', 'MongoDB', 'pgAdmin 4'],
    description: 'Developed and restructured schemas to handle large transaction sets efficiently. Analyzed database execution plans via pgAdmin 4, optimized slow queries, and implemented efficient indexing strategies that reduced load times by 40%.',
    date: 'Dec 2025',
    published: true,
    featured: true,
    category: 'Backend',
    githubUrl: 'https://github.com/aloki9singh',
    order: 1
  },
  {
    id: '3',
    name: 'Pipeline & Server Monitor',
    badges: ['PM2', 'Terminus', 'Postman', 'React'],
    description: 'Designed and deployed an internal server-side process monitoring system using PM2 and Terminus. Automated remote environment deployments and configured Postman API testing automation suites to maintain service reliability during remote operations.',
    date: 'Feb 2026',
    published: true,
    featured: false,
    category: 'DevOps',
    githubUrl: 'https://github.com/aloki9singh',
    order: 2
  },
  {
    id: '4',
    name: 'Full Stack Web Development Certification',
    badges: ['HTML', 'Chakra UI', 'React', 'Node.js', 'MongoDB'],
    description: 'Successfully completed the comprehensive Full Stack Web Development Program at Masai School. Engineered multiple frontend clone applications and developed API integration architectures within full-stack constructs.',
    date: 'Apr 2022 - Jun 2023',
    published: true,
    featured: false,
    category: 'Full Stack',
    githubUrl: 'https://github.com/aloki9singh',
    order: 3
  },
  {
    id: '5',
    name: 'Futuristic Developer Portfolio',
    badges: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    description: 'A self-representing Awwwards-quality developer portfolio. Designed with premium glassmorphism panels, customized canvas particle motion backgrounds, scroll transitions, and a secure local CMS admin interface for logs management.',
    date: 'Jul 2026',
    published: true,
    featured: false,
    category: 'Frontend',
    githubUrl: 'https://github.com/aloki9singh/aloki9singh.github.io',
    liveUrl: 'https://aloki9singh.github.io',
    order: 4
  }
];

function App() {
  const [loading, setLoading] = useState(true);
  const [showAdmin, setShowAdmin] = useState(false);
  const [projects, setProjects] = useState<ProjectLog[]>([]);

  // Load projects from localStorage or use defaults
  useEffect(() => {
    const saved = localStorage.getItem('alok_portfolio_logs');
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as ProjectLog[];
        const merged = [...parsed];
        DEFAULT_PROJECTS.forEach((defProj) => {
          if (!merged.some((p) => p.id === defProj.id)) {
            merged.push(defProj);
          }
        });
        const sorted = merged.sort((a, b) => a.order - b.order);
        setProjects(sorted);
        localStorage.setItem('alok_portfolio_logs', JSON.stringify(sorted));
      } catch (e) {
        setProjects(DEFAULT_PROJECTS);
      }
    } else {
      setProjects(DEFAULT_PROJECTS);
      localStorage.setItem('alok_portfolio_logs', JSON.stringify(DEFAULT_PROJECTS));
    }
  }, []);

  // Listen to hash changes to support the /admin routing naturally
  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#admin') {
        setShowAdmin(true);
      } else {
        setShowAdmin(false);
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const saveProjects = (updatedList: ProjectLog[]) => {
    // Re-assign correct order values based on indices
    const ordered = updatedList.map((p, index) => ({ ...p, order: index }));
    setProjects(ordered);
    localStorage.setItem('alok_portfolio_logs', JSON.stringify(ordered));
  };

  const handleAddProject = (newProj: Omit<ProjectLog, 'id' | 'order'>) => {
    const project: ProjectLog = {
      ...newProj,
      id: Date.now().toString(),
      order: 0 // Will sit at top
    };
    saveProjects([project, ...projects]);
  };

  const handleUpdateProject = (updatedProj: ProjectLog) => {
    const updated = projects.map((p) => (p.id === updatedProj.id ? updatedProj : p));
    saveProjects(updated);
  };

  const handleDeleteProject = (id: string) => {
    const filtered = projects.filter((p) => p.id !== id);
    saveProjects(filtered);
  };

  const handleReorder = (newOrderedList: ProjectLog[]) => {
    saveProjects(newOrderedList);
  };

  const closeAdmin = () => {
    window.location.hash = '';
    setShowAdmin(false);
  };

  const openAdmin = () => {
    window.location.hash = 'admin';
    setShowAdmin(true);
  };

  return (
    <div className="relative min-h-screen bg-cyber-black text-white selection:bg-cyber-cyan selection:text-black">
      {/* Premium animated background */}
      <AnimatedBackground />

      {loading && <Loader onComplete={() => setLoading(false)} />}

      {!loading && (
        <div className="relative z-10">
          <Navbar onOpenAdmin={openAdmin} />
          
          <Home />
          <About2 />
          <Skills />
          <Tools />
          
          {/* Display public-facing components, only passing published projects */}
          <ProjectContainer projects={projects.filter(p => p.published)} />
          
          <GitStats />
          
          <div className="relative z-20">
            <Contact />
            <Footer />
          </div>

          {showAdmin && (
            <AdminDashboard
              projects={projects}
              onAdd={handleAddProject}
              onUpdate={handleUpdateProject}
              onDelete={handleDeleteProject}
              onReorder={handleReorder}
              onClose={closeAdmin}
            />
          )}
        </div>
      )}
    </div>
  );
}

export default App;
