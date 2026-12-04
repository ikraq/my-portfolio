import React, { useState } from 'react';
import {
  Code,
  Database,
  LineChart,
  Wrench,
  Server,
  Users,
  Search,
  X,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { skillCategories, skillsData } from '../data/portfolioData';
import './Skills.css';

const CATEGORY_ICONS = {
  All: null,
  'Data Science': LineChart,
  Development: Code,
  Database: Database,
  Networking: Server,
  Tools: Wrench,
  'Soft Skills': Users,
};

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSkill, setSelectedSkill] = useState(skillsData[0]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredSkills = skillsData.filter((skill) => {
    const matchesCategory = activeCategory === 'All' || skill.category === activeCategory;
    const matchesSearch =
      !normalizedQuery ||
      skill.name.toLowerCase().includes(normalizedQuery) ||
      skill.context.toLowerCase().includes(normalizedQuery) ||
      skill.category.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesSearch;
  });

  const getCategoryCount = (catId) =>
    catId === 'All'
      ? skillsData.length
      : skillsData.filter((s) => s.category === catId).length;

  const handleCategoryChange = (catId) => {
    setActiveCategory(catId);
    const nextList =
      catId === 'All' ? skillsData : skillsData.filter((s) => s.category === catId);
    if (nextList.length > 0 && (!selectedSkill || (catId !== 'All' && selectedSkill.category !== catId))) {
      setSelectedSkill(nextList[0]);
    }
  };

  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">02 / Technical Stack</span>
          <h2 className="section-title">Skills &amp; Capabilities</h2>
          <p className="section-subtitle">
            Filter by engineering domain or click any skill to inspect how I apply it across data
            analytics, database design, and full-stack software projects.
          </p>
        </div>

        <div className="skills-toolbar">
          <div className="skills-filter" role="tablist" aria-label="Skill categories">
            {skillCategories.map((cat) => {
              const Icon = CATEGORY_ICONS[cat.id];
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat.id}
                  className={`filter-btn ${activeCategory === cat.id ? 'active' : ''}`}
                  onClick={() => handleCategoryChange(cat.id)}
                >
                  {Icon && <Icon size={16} />}
                  <span>{cat.label}</span>
                  <span className="filter-count">{getCategoryCount(cat.id)}</span>
                </button>
              );
            })}
          </div>

          <div className="skills-search-box">
            <Search size={16} className="skills-search-icon" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skill (e.g. SQL, React, SAS)..."
              aria-label="Search skills"
            />
            {searchQuery && (
              <button
                type="button"
                className="skills-search-clear"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        {filteredSkills.length === 0 ? (
          <div className="surface-card skills-empty">
            <p>No skills match &ldquo;{searchQuery}&rdquo; in this category.</p>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('All');
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="skills-grid">
            {filteredSkills.map((skill) => {
              const isSelected = selectedSkill?.name === skill.name;
              return (
                <button
                  key={skill.name}
                  type="button"
                  className={`surface-card interactive-card skill-card ${
                    isSelected ? 'selected' : ''
                  }`}
                  onClick={() => setSelectedSkill(skill)}
                  aria-pressed={isSelected}
                >
                  <span className="skill-card-category">{skill.category}</span>
                  <span className="skill-name">{skill.name}</span>
                </button>
              );
            })}
          </div>
        )}

        {selectedSkill && (
          <div className="surface-card skill-inspector" aria-live="polite">
            <div className="skill-inspector-meta">
              <Sparkles size={16} />
              <span>{selectedSkill.category}</span>
            </div>
            <div className="skill-inspector-content">
              <div>
                <h3>{selectedSkill.name}</h3>
                <p>{selectedSkill.context}</p>
              </div>
              <a href="#projects" className="btn btn-outline btn-sm">
                See Applied in SAKT <ArrowRight size={15} />
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Skills;
