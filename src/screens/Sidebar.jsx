import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation, matchPath } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faHome,
  faUserTie,
  faFolderOpen,
  faSignOutAlt,
  faBars,
  faWindowRestore,
  faClipboardList,
  faDatabase,
} from '@fortawesome/free-solid-svg-icons';
import './Sidebar.css';

const Sidebar = ({ currentRoute }) => {
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(false);
  const [isSidebarPinned, setIsSidebarPinned] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // keep submenus open once clicked (no toggle-close)
  const [isBidderOpen, setIsBidderOpen] = useState(false);
  const [isProjectOpen, setIsProjectOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const dropdownRef = useRef(null);
  const hamburgerRef = useRef(null);

  const sectionIdMatch = location.pathname.match(
    /\/(bidders|extension-dates|bidder-details|milestone-tracker|forms|dates|account|expenses|variations|notes)\/(\d+)/
  );
  const sectionId = sectionIdMatch ? sectionIdMatch[2] : '1';

  const isPath = (pattern) =>
    !!matchPath({ path: pattern, end: true }, location.pathname);

  const bidderChildPatterns = [
    '/bidders/:id',
    '/extension-dates/:id',
    '/bidder-details/:id',
    '/milestone-tracker/:id',
  ];
  const projectChildPatterns = [
    '/dates/:id',
    '/account/:id',
    '/expenses/:id',
    '/variations/:id',
    '/notes/:id',
  ];
  const onAny = (patterns) => patterns.some((p) => isPath(p));

  // auto-open relevant submenu when landing on a child route
  useEffect(() => {
    if (onAny(bidderChildPatterns)) {
      setIsBidderOpen(true);
      setIsSidebarPinned(true);      // keep sidebar open
      setIsSidebarExpanded(true);
    }
    if (onAny(projectChildPatterns)) {
      setIsProjectOpen(true);
      setIsSidebarPinned(true);      // keep sidebar open
      setIsSidebarExpanded(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  const toggleSidebarPin = () => setIsSidebarPinned((prev) => !prev);
  const toggleMobileMenu = () => setIsMobileMenuOpen((prev) => !prev);
  const handleLogout = () => navigate('/');

  // ONE-CLICK open + pin + navigate (do not toggle-close)
  const openSidebarPermanently = () => {
    setIsSidebarPinned(true);
    setIsSidebarExpanded(true);
  };
  const handleBidderClick = () => {
    openSidebarPermanently();
    setIsBidderOpen(true);
    // Link will still navigate to /bidders
  };
  const handleProjectClick = () => {
    openSidebarPermanently();
    setIsProjectOpen(true);
    // Link will still navigate to /projects
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        isMobileMenuOpen &&
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        hamburgerRef.current &&
        !hamburgerRef.current.contains(event.target)
      ) {
        setIsMobileMenuOpen(false);
      }
    };
    if (isMobileMenuOpen) document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isMobileMenuOpen]);

  return (
    <div className="sidebar-container">
      {/* Mobile hamburger */}
      <div className={`hamburger-menu ${isMobileMenuOpen ? 'open' : ''}`}>
        <button ref={hamburgerRef} onClick={toggleMobileMenu} className="hamburger-btn">
          <FontAwesomeIcon icon={faBars} className="hamburger-icon" />
        </button>

        {isMobileMenuOpen && (
          <nav ref={dropdownRef} className="mobile-nav-dropdown">
            <Link
              to="/home"
              className={`mobile-nav-link ${location.pathname === '/home' ? 'active' : ''}`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <FontAwesomeIcon icon={faHome} className="mobile-nav-icon" />
              <span>Home</span>
            </Link>

            {/* Standalone FORMS */}
            <Link
              to={`/forms/${sectionId}`}
              className={`mobile-nav-link ${isPath('/forms/:id') ? 'active' : ''}`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <FontAwesomeIcon icon={faClipboardList} className="mobile-nav-icon" />
              <span>Forms</span>
            </Link>

            {/* Bidder Section (one tap opens submenu; keep drawer open) */}
            <button
              type="button"
              className="mobile-nav-link"
              onClick={() => {
                setIsBidderOpen(true);
                openSidebarPermanently();
              }}
            >
              <FontAwesomeIcon icon={faUserTie} className="mobile-nav-icon" />
              <span>Bidder Section</span>
            </button>
            {isBidderOpen && (
              <div className="mobile-submenu">
                <Link
                  to={`/bidders/${sectionId}`}
                  className={`mobile-nav-sublink ${isPath('/bidders/:id') ? 'active' : ''}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <span>Forms</span>
                </Link>
                <Link
                  to={`/extension-dates/${sectionId}`}
                  className={`mobile-nav-sublink ${isPath('/extension-dates/:id') ? 'active' : ''}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <span>Extensions</span>
                </Link>
                <Link
                  to={`/bidder-details/${sectionId}`}
                  className={`mobile-nav-sublink ${isPath('/bidder-details/:id') ? 'active' : ''}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <span>Bidders</span>
                </Link>
                <Link
                  to={`/milestone-tracker/${sectionId}`}
                  className={`mobile-nav-sublink ${isPath('/milestone-tracker/:id') ? 'active' : ''}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <span>Milestones</span>
                </Link>
              </div>
            )}

            {/* Project Section */}
            <button
              type="button"
              className="mobile-nav-link"
              onClick={() => {
                setIsProjectOpen(true);
                openSidebarPermanently();
              }}
            >
              <FontAwesomeIcon icon={faFolderOpen} className="mobile-nav-icon" />
              <span>Project Section</span>
            </button>
            {isProjectOpen && (
              <div className="mobile-submenu">
                <Link
                  to={`/dates/${sectionId}`}
                  className={`mobile-nav-sublink ${isPath('/dates/:id') ? 'active' : ''}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <span>Completion Dates</span>
                </Link>
                <Link
                  to={`/account/${sectionId}`}
                  className={`mobile-nav-sublink ${isPath('/account/:id') ? 'active' : ''}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <span>Running Account</span>
                </Link>
                <Link
                  to={`/expenses/${sectionId}`}
                  className={`mobile-nav-sublink ${isPath('/expenses/:id') ? 'active' : ''}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <span>Expenses</span>
                </Link>
                <Link
                  to={`/variations/${sectionId}`}
                  className={`mobile-nav-sublink ${isPath('/variations/:id') ? 'active' : ''}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <span>Variations</span>
                </Link>
                <Link
                  to={`/notes/${sectionId}`}
                  className={`mobile-nav-sublink ${isPath('/notes/:id') ? 'active' : ''}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <span>Notes</span>
                </Link>
              </div>
            )}

            <Link
              to="/tasklist"
              className={`mobile-nav-link ${location.pathname === '/tasklist' ? 'active' : ''}`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <FontAwesomeIcon icon={faClipboardList} className="mobile-nav-icon" />
              <span>TaskList</span>
            </Link>
            <Link
              to="/tasks"
              className={`mobile-nav-link ${location.pathname === '/tasks' ? 'active' : ''}`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <FontAwesomeIcon icon={faDatabase} className="mobile-nav-icon" />
              <span>Local History</span>
            </Link>
            <button className="mobile-nav-link sidebar-logout-btn" onClick={handleLogout}>
              <FontAwesomeIcon icon={faSignOutAlt} className="mobile-nav-icon" />
              <span>Logout</span>
            </button>
          </nav>
        )}
      </div>

      {/* Desktop / tablet */}
      <aside
        className={`sidebar ${isSidebarPinned || isSidebarExpanded ? 'expanded' : ''} ${
          isSidebarPinned ? 'pinned' : ''
        }`}
        onMouseEnter={() => !isSidebarPinned && setIsSidebarExpanded(true)}
        onMouseLeave={() => !isSidebarPinned && setIsSidebarExpanded(false)}
      >
        <div className="sidebar-header" />
        <nav className="sidebar-nav">
          <Link to="/home" className={`sidebar-link ${location.pathname === '/home' ? 'active' : ''}`}>
            <FontAwesomeIcon icon={faHome} className="sidebar-icon" />
            {(isSidebarPinned || isSidebarExpanded) && <span>Home</span>}
          </Link>

          {/* Standalone Forms */}
          <Link to={`/forms/${sectionId}`} className={`sidebar-link ${isPath('/forms/:id') ? 'active' : ''}`}>
            <FontAwesomeIcon icon={faClipboardList} className="sidebar-icon" />
            {(isSidebarPinned || isSidebarExpanded) && <span>Forms</span>}
          </Link>

          {/* Bidder Section — one click opens & pins */}
          <Link
            to="/bidders"
            onClick={handleBidderClick}
            className={`sidebar-link ${isPath('/bidders') ? 'active' : ''}`}
          >
            <FontAwesomeIcon icon={faUserTie} className="sidebar-icon" />
            {(isSidebarPinned || isSidebarExpanded) && (
              <span>
                Bidder
                <br />
                Section
              </span>
            )}
          </Link>
          {(isSidebarPinned || isSidebarExpanded) && isBidderOpen && (
            <div className="sidebar-bidder-subsection">
              <Link
                to={`/extension-dates/${sectionId}`}
                className={`sidebar-sub-link ${isPath('/extension-dates/:id') ? 'active' : ''}`}
              >
                <span>Extensions</span>
              </Link>
              <Link
                to={`/bidder-details/${sectionId}`}
                className={`sidebar-sub-link ${isPath('/bidder-details/:id') ? 'active' : ''}`}
              >
                <span>Bidders</span>
              </Link>
              <Link
                to={`/milestone-tracker/${sectionId}`}
                className={`sidebar-sub-link ${isPath('/milestone-tracker/:id') ? 'active' : ''}`}
              >
                <span>Milestones</span>
              </Link>
            </div>
          )}

          {/* Project Section — one click opens & pins */}
          <Link
            to="/projects"
            onClick={handleProjectClick}
            className={`sidebar-link ${isPath('/projects') ? 'active' : ''}`}
          >
            <FontAwesomeIcon icon={faFolderOpen} className="sidebar-icon" />
            {(isSidebarPinned || isSidebarExpanded) && (
              <span>
                Project
                <br />
                Section
              </span>
            )}
          </Link>
          {(isSidebarPinned || isSidebarExpanded) && isProjectOpen && (
            <div className="sidebar-project-subsection">
              <Link
                to={`/dates/${sectionId}`}
                className={`sidebar-sub-link ${isPath('/dates/:id') ? 'active' : ''}`}
              >
                <span>Completion Dates</span>
              </Link>
              <Link
                to={`/account/${sectionId}`}
                className={`sidebar-sub-link ${isPath('/account/:id') ? 'active' : ''}`}
              >
                <span>Running Account</span>
              </Link>
              <Link
                to={`/expenses/${sectionId}`}
                className={`sidebar-sub-link ${isPath('/expenses/:id') ? 'active' : ''}`}
              >
                <span>Expenses</span>
              </Link>
              <Link
                to={`/variations/${sectionId}`}
                className={`sidebar-sub-link ${isPath('/variations/:id') ? 'active' : ''}`}
              >
                <span>Variations</span>
              </Link>
              <Link
                to={`/notes/${sectionId}`}
                className={`sidebar-sub-link ${isPath('/notes/:id') ? 'active' : ''}`}
              >
                <span>Notes</span>
              </Link>
            </div>
          )}

          <Link to="/tasklist" className={`sidebar-link ${location.pathname === '/tasklist' ? 'active' : ''}`}>
            <FontAwesomeIcon icon={faClipboardList} className="sidebar-icon" />
            {(isSidebarPinned || isSidebarExpanded) && <span>TaskList</span>}
          </Link>

          <Link to="/tasks" className={`sidebar-link ${location.pathname === '/tasks' ? 'active' : ''}`}>
            <FontAwesomeIcon icon={faDatabase} className="sidebar-icon" />
            {(isSidebarPinned || isSidebarExpanded) && (
              <span>
                Local
                <br />
                History
              </span>
            )}
          </Link>
        </nav>

        <div className="sidebar-footer">
          <button
            onClick={toggleSidebarPin}
            className={`sidebar-toggle-btn ${isSidebarPinned ? 'pinned' : ''}`}
            title={isSidebarPinned ? 'Unpin Sidebar' : 'Pin Sidebar'}
          >
            <FontAwesomeIcon icon={faWindowRestore} className="toggle-icon" />
            {(isSidebarPinned || isSidebarExpanded) && <span>{isSidebarPinned ? 'Unpin' : 'Pin'}</span>}
          </button>
          <button onClick={handleLogout} className="sidebar-link sidebar-logout-btn">
            <FontAwesomeIcon icon={faSignOutAlt} className="sidebar-icon" />
            {(isSidebarPinned || isSidebarExpanded) && <span>Logout</span>}
          </button>
        </div>
      </aside>
    </div>
  );
};

export default Sidebar;
