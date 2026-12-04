'use client';

import { useEffect, useState } from 'react';
import styles from './nav.module.css';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';


export interface SubsectionItem {
  id: string;
  label: string;
}

export interface SectionItem {
  id: string;
  label: string;
  subs: SubsectionItem[];
}

interface SidebarProps {
  /** Pass explicit sections, or omit to auto-detect headings with `id` attributes. */
  sections?: SectionItem[];
  /** Heading displayed at the top of the sidebar. */
  title?: string;
  /** Element ID that triggers the sidebar to appear once scrolled to. */
  showAfterId?: string;
}

export default function Sidebar({
  sections = [],
  title = 'contents',
  showAfterId = 'experience',
}: SidebarProps) {
  const [activeSectionId, setActiveSectionId] = useState<string>('');
  const [activeSubId, setActiveSubId] = useState<string>('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Show sidebar only once the user scrolls to `showAfterId`
  useEffect(() => {
    const checkVisibility = () => {
      const target = document.getElementById(showAfterId);
      if (!target) {
        setIsVisible(true);
        return;
      }

      const { top } = target.getBoundingClientRect();
      const visible = top <= window.innerHeight * 0.45;
      setIsVisible(visible);
      if (!visible) setMobileOpen(false);
    };

    checkVisibility();
    window.addEventListener('scroll', checkVisibility, { passive: true });
    window.addEventListener('resize', checkVisibility);
    return () => {
      window.removeEventListener('scroll', checkVisibility);
      window.removeEventListener('resize', checkVisibility);
    };
  }, [showAfterId]);

  // Sync explicit sections
  useEffect(() => {
    setActiveSectionId((prev) => prev || sections[0]?.id || '');
  }, [sections]);

  // Track both the active section and active subsection based on scroll position
  useEffect(() => {
    if (sections.length === 0) return;

    const updateActive = () => {
      //check if the top of the rectangle is within top 40% of the screen
      //note that the top of the screen is 0
      const threshold = window.innerHeight * 0.4;
      let currentSection = sections[0].id;
      let currentSub = '';

      //there's probably a bit of cleaning to do here later
      sectionLoop: for (const item of sections) {
        const elt = document.getElementById(item.id);
        if (elt) {
          const elTop = elt.getBoundingClientRect().top;
          if (elTop <= threshold) {
            currentSection = item.id;
            currentSub = ''; // Reset subsection when entering a new section
          }
        }

        for (const sub of item.subs) {
          const subEl = document.getElementById(sub.id);
          if (subEl) {
            const subRect = subEl.getBoundingClientRect();
            // if (subRect.bottom >= 0 || subRect.top <= threshold) {
            if (subRect.top <= threshold) {
              currentSection = item.id;
              currentSub = sub.id;
            //   break sectionLoop;
            }
          }
        }
      }

      setActiveSectionId(currentSection);
      setActiveSubId(currentSub);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive);
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, [sections]);

  const [animateClose, setAnimateClose] = useState(false);

  // Enable delayed close animation once opened, reset when resizing back to desktop
  useEffect(() => {
    if (mobileOpen) setAnimateClose(true);
  }, [mobileOpen]);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1300px)');
    const onChange = (e: MediaQueryListEvent) => {
      if (!e.matches) {
        setMobileOpen(false);
        setAnimateClose(false);
      }
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Close mobile drawer on Escape
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string,
    subId = ''
  ) => {
    e.preventDefault();
    const targetId = subId || sectionId;

    if (targetId.length === 0) {
      document.body.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(
        null,
        '',
        window.location.pathname + window.location.search
      );
    } else {
      const target = document.getElementById(targetId);
      if (!target) return;
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.pushState(null, '', `#${targetId}`);
    }

    setActiveSectionId(sectionId);
    setActiveSubId(subId);
    setMobileOpen(false);
  };

  const handleSidebarClick = (e: React.MouseEvent<HTMLElement>) => {
    if (!mobileOpen) return;
    if (!(e.target as HTMLElement).closest('a')) {
      setMobileOpen(false);
    }
  };

  if (sections.length === 0) return null;

  const navContent = (
    <ul className={styles.list}>
      {sections.map((section) => {
        const isSectionActive = section.id === activeSectionId;
        const isSubVisible = isSectionActive || mobileOpen;

        return (
          <li key={section.id} className={styles.item}>
            <a
              href={`#${section.id}`}
              onClick={(e) => handleClick(e, section.id)}
              aria-current={
                isSectionActive && !activeSubId ? 'location' : undefined
              }
              className={`${styles.link} ${
                isSectionActive ? styles.active : ''
              }`}
            >
              {section.label}
            </a>


            {section.subs.length > 0 && (
              <div
                className={`${styles.subListWrapper} ${isSectionActive ? styles.subListOpen : ''}`}
                aria-hidden={!isSubVisible}
              >
                <ul className={`${styles.list} ${styles.subList}`}>
                  {section.subs.map((sub) => {
                    const isSubActive = sub.id === activeSubId;
                    return (
                      <li key={sub.id} className={styles.subItem}>
                        <a
                          href={`#${sub.id}`}
                          onClick={(e) => handleClick(e, section.id, sub.id)}
                          tabIndex={isSubVisible ? undefined : -1}
                          aria-current={isSubActive ? 'location' : undefined}
                          className={`${styles.link} ${isSubActive ? styles.active : ''}`}
                        >
                          {sub.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  )

  return (
    <>
      <button
        type="button"
        className={`${styles.mobileToggle} ${isVisible ? styles.visible : ''}`}
        onClick={() => setMobileOpen((open) => !open)}
        aria-expanded={mobileOpen}
        aria-controls="section-sidebar"
      >
        {mobileOpen ? 
          (<p><CloseRoundedIcon fontSize="inherit" style={{verticalAlign: '-.2em'}} /> close </p>) : 
          (<p><MenuRoundedIcon fontSize="inherit" style={{verticalAlign: '-.2em'}} /> {title}</p>)
        }
      </button>

      <div
        className={`${styles.backdrop} ${mobileOpen ? styles.open : ''}`}
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
      />

      <aside
        id="section-sidebar"
        aria-label="Section navigation"
        onClick={handleSidebarClick}
        className={`${styles.sidebar} ${isVisible ? styles.visible : ''} ${
          animateClose ? styles.animateClose : ''
        } ${mobileOpen ? styles.open : ''}`}
      >
        <nav>
          {navContent}
        </nav>
      </aside>
    </>
  );
}