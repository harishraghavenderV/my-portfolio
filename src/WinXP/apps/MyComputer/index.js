import React, { useState, useMemo, useEffect, useRef } from 'react';
import styled, { css } from 'styled-components';

import { WindowDropDowns } from 'components';
import WindowDropDown from 'components/WindowDropDowns/WindowDropDown';
import dropDownData from './dropDownData';
import go from 'assets/windowsIcons/290.png';
import search from 'assets/windowsIcons/299(32x32).png';
import computer from 'assets/windowsIcons/676(16x16).png';
import back from 'assets/windowsIcons/back.png';
import forward from 'assets/windowsIcons/forward.png';
import up from 'assets/windowsIcons/up.png';
import viewInfo from 'assets/windowsIcons/view-info.ico';
import remove from 'assets/windowsIcons/302(16x16).png';
import control from 'assets/windowsIcons/300(16x16).png';
import network from 'assets/windowsIcons/693(16x16).png';
import document from 'assets/windowsIcons/308(16x16).png';
import folderSmall from 'assets/windowsIcons/318(16x16).png';
import menu from 'assets/windowsIcons/358(32x32).png';
import folder from 'assets/windowsIcons/318(48x48).png';
import folderOpen from 'assets/windowsIcons/337(32x32).png';
import disk from 'assets/windowsIcons/334(48x48).png';
import cd from 'assets/windowsIcons/111(48x48).png';
import dropdown from 'assets/windowsIcons/dropdown.png';
import pullup from 'assets/windowsIcons/pullup.png';
import logo from 'assets/github-logo.png';
import mine from 'assets/minesweeper/mine-icon.png';
import notepad from 'assets/windowsIcons/327(16x16).png';
import outlook from 'assets/windowsIcons/887(16x16).png';
import paint from 'assets/windowsIcons/680(16x16).png';
import ie from 'assets/windowsIcons/ie-paper.png';
import windows from 'assets/windowsIcons/windows.png';

function MyComputer({ onClose, onOpenApp }) {
  const [viewMode, setViewMode] = useState('Tiles'); // 'Thumbnails' | 'Tiles' | 'Icons' | 'List' | 'Details'
  const [sortBy, setSortBy] = useState('name'); // 'name' | 'type' | 'size' | 'free'
  const [sortOrder, setSortOrder] = useState('asc'); // 'asc' | 'desc'
  const [selectedItemId, setSelectedItemId] = useState(null);
  const [viewMenuOpen, setViewMenuOpen] = useState(false);
  
  // Navigation & TreeView States
  const [showFoldersSidebar, setShowFoldersSidebar] = useState(false);
  const [currentFolderId, setCurrentFolderId] = useState('my_computer');
  const [history, setHistory] = useState(['my_computer']);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [treeExpanded, setTreeExpanded] = useState({
    desktop: true,
    my_computer: true,
  });

  const menuButtonRef = useRef(null);

  // Folder Tree Directory Database
  const foldersData = useMemo(() => ({
    desktop: {
      id: 'desktop',
      name: 'Desktop',
      icon: computer,
      level: 0,
      parent: null,
      children: ['my_documents', 'my_computer', 'network_places', 'recycle_bin'],
    },
    my_documents: {
      id: 'my_documents',
      name: 'My Documents',
      icon: document,
      level: 1,
      parent: 'desktop',
      children: [],
    },
    my_computer: {
      id: 'my_computer',
      name: 'My Computer',
      icon: computer,
      level: 1,
      parent: 'desktop',
      children: ['disk_c', 'cd_d', 'control_panel'],
    },
    disk_c: {
      id: 'disk_c',
      name: 'Local Disk (C:)',
      icon: disk,
      level: 2,
      parent: 'my_computer',
      children: [],
    },
    cd_d: {
      id: 'cd_d',
      name: 'CD Drive (D:)',
      icon: cd,
      level: 2,
      parent: 'my_computer',
      children: [],
    },
    control_panel: {
      id: 'control_panel',
      name: 'Control Panel',
      icon: control,
      level: 2,
      parent: 'my_computer',
      children: [],
    },
    network_places: {
      id: 'network_places',
      name: 'My Network Places',
      icon: network,
      level: 1,
      parent: 'desktop',
      children: [],
    },
    recycle_bin: {
      id: 'recycle_bin',
      name: 'Recycle Bin',
      icon: folderSmall,
      level: 1,
      parent: 'desktop',
      children: [],
    }
  }), []);

  const currentFolderData = foldersData[currentFolderId];

  // Right pane contents database
  const rightPaneGroups = useMemo(() => {
    switch (currentFolderId) {
      case 'my_computer':
        return [
          {
            title: 'Files Stored on This Computer',
            items: [
              { id: 'shared_docs', name: 'Shared Documents', type: 'File Folder', size: '', free: '', icon: folder, iconSmall: folderSmall, folderNav: 'my_documents' },
              { id: 'user_docs', name: "User's Documents", type: 'File Folder', size: '', free: '', icon: folder, iconSmall: folderSmall, folderNav: 'my_documents' },
            ],
          },
          {
            title: 'Hard Disk Drives',
            items: [
              { id: 'disk_c', name: 'Local Disk (C:)', type: 'Local Disk', size: '74.5 GB', free: '12.3 GB', icon: disk, iconSmall: disk, folderNav: 'disk_c' },
            ],
          },
          {
            title: 'Devices with Removable Storage',
            items: [
              { id: 'cd_d', name: 'CD Drive (D:)', type: 'CD Drive', size: '650 MB', free: '0 bytes', icon: cd, iconSmall: cd, folderNav: 'cd_d' },
            ],
          },
          {
            title: 'About Me :)',
            items: [
              { id: 'github', name: 'Github', type: 'Internet Shortcut', size: '', free: '', icon: logo, iconSmall: logo, link: 'https://github.com/ShizukuIchi' },
              { id: 'website', name: 'My Website', type: 'Internet Shortcut', size: '', free: '', icon: 'https://a.ppy.sh/2926513_1448497605.png', iconSmall: 'https://a.ppy.sh/2926513_1448497605.png', link: 'https://sh1zuku.csie.io' },
            ],
          },
        ];
      case 'desktop':
        return [
          {
            title: 'Desktop Items',
            items: [
              { id: 'my_docs_link', name: 'My Documents', type: 'System Folder', size: '', free: '', icon: document, iconSmall: document, folderNav: 'my_documents' },
              { id: 'my_computer_link', name: 'My Computer', type: 'System Folder', size: '', free: '', icon: computer, iconSmall: computer, folderNav: 'my_computer' },
              { id: 'network_link', name: 'My Network Places', type: 'System Folder', size: '', free: '', icon: network, iconSmall: network, folderNav: 'network_places' },
              { id: 'recycle_link', name: 'Recycle Bin', type: 'System Folder', size: '', free: '', icon: folderSmall, iconSmall: folderSmall, folderNav: 'recycle_bin' },
              { id: 'about_me_link', name: 'About Me', type: 'Shortcut', size: '1 KB', free: '', icon: computer, iconSmall: computer, actionApp: 'About Me' },
              { id: 'skills_link', name: 'Skills.exe', type: 'Application', size: '240 KB', free: '', icon: notepad, iconSmall: notepad, actionApp: 'Skills' },
              { id: 'experience_link', name: 'Experience', type: 'Shortcut', size: '1 KB', free: '', icon: paint, iconSmall: paint, actionApp: 'Experience' },
              { id: 'projects_link', name: 'Projects', type: 'Shortcut', size: '1 KB', free: '', icon: ie, iconSmall: ie, actionApp: 'Projects' },
              { id: 'certifications_link', name: 'Certifications', type: 'Shortcut', size: '1 KB', free: '', icon: outlook, iconSmall: outlook, actionApp: 'Certifications' },
              { id: 'contact_link', name: 'Contact', type: 'Shortcut', size: '1 KB', free: '', icon: notepad, iconSmall: notepad, actionApp: 'Contact' },
              { id: 'resume_link', name: 'Resume.pdf', type: 'Adobe Acrobat Document', size: '120 KB', free: '', icon: computer, iconSmall: computer, actionApp: 'Resume' },
            ]
          }
        ];
      case 'my_documents':
        return [
          {
            title: 'Personal Documents',
            items: [
              { id: 'about_me_doc', name: 'About Me.txt', type: 'Text Document', size: '2 KB', free: '', icon: notepad, iconSmall: notepad, actionApp: 'About Me' },
              { id: 'resume_doc', name: 'Resume.pdf', type: 'Adobe Acrobat Document', size: '120 KB', free: '', icon: computer, iconSmall: computer, actionApp: 'Resume' },
              { id: 'skills_doc', name: 'Skills.lnk', type: 'Shortcut', size: '1 KB', free: '', icon: notepad, iconSmall: notepad, actionApp: 'Skills' },
              { id: 'experience_doc', name: 'Experience.lnk', type: 'Shortcut', size: '1 KB', free: '', icon: paint, iconSmall: paint, actionApp: 'Experience' },
              { id: 'projects_doc', name: 'Projects.lnk', type: 'Shortcut', size: '1 KB', free: '', icon: ie, iconSmall: ie, actionApp: 'Projects' },
              { id: 'certifications_doc', name: 'Certifications.lnk', type: 'Shortcut', size: '1 KB', free: '', icon: outlook, iconSmall: outlook, actionApp: 'Certifications' },
              { id: 'contact_doc', name: 'Contact.lnk', type: 'Shortcut', size: '1 KB', free: '', icon: notepad, iconSmall: notepad, actionApp: 'Contact' },
            ]
          }
        ];
      case 'disk_c':
        return [
          {
            title: 'Folders on Local Disk (C:)',
            items: [
              { id: 'c_docs', name: 'My Documents', type: 'File Folder', size: '', free: '', icon: folder, iconSmall: folderSmall, folderNav: 'my_documents' },
              { id: 'c_programs', name: 'Program Files', type: 'File Folder', size: '', free: '', icon: folder, iconSmall: folderSmall, folderNav: 'control_panel' },
              { id: 'c_windows', name: 'Windows', type: 'File Folder', size: '', free: '', icon: folder, iconSmall: folderSmall, folderNav: 'my_computer' },
            ]
          }
        ];
      case 'cd_d':
        return [
          {
            title: 'Files on CD Drive (D:)',
            items: [
              { id: 'd_zip', name: 'Portfolio_Backup.zip', type: 'Compressed Folder', size: '4.5 MB', free: '', icon: folder, iconSmall: folderSmall },
              { id: 'd_readme', name: 'Readme.txt', type: 'Text Document', size: '1 KB', free: '', icon: notepad, iconSmall: notepad },
            ]
          }
        ];
      case 'control_panel':
        return [
          {
            title: 'System Settings',
            items: [
              { id: 'cp_users', name: 'User Accounts', type: 'Control Panel Utility', size: '', free: '', icon: control, iconSmall: control, actionApp: 'About Me' },
              { id: 'cp_programs', name: 'Add or Remove Programs', type: 'Control Panel Utility', size: '', free: '', icon: remove, iconSmall: remove, actionApp: 'Skills' },
              { id: 'cp_display', name: 'Display Settings', type: 'Control Panel Utility', size: '', free: '', icon: control, iconSmall: control, actionApp: 'Projects' },
              { id: 'cp_datetime', name: 'Date and Time', type: 'Control Panel Utility', size: '', free: '', icon: control, iconSmall: control, actionApp: 'Certifications' },
            ]
          }
        ];
      case 'network_places':
        return [
          {
            title: 'Network Connections',
            items: [
              { id: 'net_local', name: 'Local Network Connection', type: 'Network Connection', size: '', free: '', icon: network, iconSmall: network },
              { id: 'net_remote', name: 'Remote Access Connection', type: 'Network Connection', size: '', free: '', icon: network, iconSmall: network },
            ]
          }
        ];
      case 'recycle_bin':
        return [
          {
            title: 'Deleted Files',
            items: [
              { id: 'rb_design', name: 'Old_Design.psd', type: 'Photoshop Document', size: '14 MB', free: '', icon: paint, iconSmall: paint },
              { id: 'rb_trash', name: 'trash.txt', type: 'Text Document', size: '0 KB', free: '', icon: notepad, iconSmall: notepad },
            ]
          }
        ];
      default:
        return [];
    }
  }, [currentFolderId]);

  // Navigation Logic
  const navigateTo = (folderId) => {
    if (folderId === currentFolderId) return;

    // Truncate history forward if we are back in history and append new node
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(folderId);

    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
    setCurrentFolderId(folderId);
    setSelectedItemId(null);
  };

  const handleBack = () => {
    if (historyIndex > 0) {
      const prevIndex = historyIndex - 1;
      setHistoryIndex(prevIndex);
      setCurrentFolderId(history[prevIndex]);
      setSelectedItemId(null);
    }
  };

  const handleForward = () => {
    if (historyIndex < history.length - 1) {
      const nextIndex = historyIndex + 1;
      setHistoryIndex(nextIndex);
      setCurrentFolderId(history[nextIndex]);
      setSelectedItemId(null);
    }
  };

  const handleUpLevel = () => {
    const parentId = foldersData[currentFolderId]?.parent;
    if (parentId) {
      navigateTo(parentId);
    }
  };

  const toggleNodeExpand = (nodeId) => {
    setTreeExpanded(prev => ({
      ...prev,
      [nodeId]: !prev[nodeId]
    }));
  };

  const canGoBack = historyIndex > 0;
  const canGoForward = historyIndex < history.length - 1;
  const canGoUp = foldersData[currentFolderId]?.parent !== null;

  // Dynamic dropdown menu data with circle icon next to current view mode
  const dynamicDropDownData = useMemo(() => {
    const updatedView = dropDownData.View.map(item => {
      if (['Thumbnails', 'Tiles', 'Icons', 'List', 'Details'].includes(item.text)) {
        return {
          ...item,
          symbol: item.text === viewMode ? 'circle' : undefined,
        };
      }
      if (item.text === 'Folders') {
        return {
          ...item,
          symbol: showFoldersSidebar ? 'check' : undefined,
        };
      }
      return item;
    });
    return {
      ...dropDownData,
      View: updatedView,
    };
  }, [viewMode, showFoldersSidebar]);

  // Sorting logic inside groups (keep categories static, sort files within them)
  const sortedGroups = useMemo(() => {
    return rightPaneGroups.map(group => {
      const sortedItems = [...group.items].sort((a, b) => {
        let valA = a[sortBy] || '';
        let valB = b[sortBy] || '';

        // Handle string comparison
        if (typeof valA === 'string') valA = valA.toLowerCase();
        if (typeof valB === 'string') valB = valB.toLowerCase();

        // Push empty values to bottom
        if (valA === '' && valB !== '') return 1;
        if (valB === '' && valA !== '') return -1;

        if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
        if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
        return 0;
      });
      return {
        ...group,
        items: sortedItems,
      };
    });
  }, [rightPaneGroups, sortBy, sortOrder]);

  const handleHeaderClick = (field) => {
    if (sortBy === field) {
      setSortOrder(order => (order === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
  };

  function onClickOptionItem(item) {
    if (['Thumbnails', 'Tiles', 'Icons', 'List', 'Details'].includes(item)) {
      setViewMode(item);
    } else if (item === 'Folders') {
      setShowFoldersSidebar(prev => !prev);
    } else if (item === 'Close') {
      onClose();
    }
  }

  function handleItemClick(e, id) {
    e.stopPropagation();
    setSelectedItemId(id);
  }

  function handleItemDoubleClick(item) {
    if (item.folderNav) {
      navigateTo(item.folderNav);
    } else if (item.link) {
      window.open(item.link, '_blank');
    } else if (item.actionApp) {
      if (onOpenApp) onOpenApp(item.actionApp);
    }
  }

  function handlePaneClick() {
    setSelectedItemId(null);
  }

  // Handle clicking outside to close custom toolbar dropdown
  useEffect(() => {
    function handleOutsideClick(e) {
      if (viewMenuOpen && menuButtonRef.current && !menuButtonRef.current.contains(e.target)) {
        setViewMenuOpen(false);
      }
    }
    window.addEventListener('mousedown', handleOutsideClick);
    return () => window.removeEventListener('mousedown', handleOutsideClick);
  }, [viewMenuOpen]);

  // Recursively render folder tree sidebar
  const renderTreeNode = (nodeId, level = 0) => {
    const node = foldersData[nodeId];
    if (!node) return null;

    const hasChildren = node.children && node.children.length > 0;
    const isExpanded = treeExpanded[nodeId];
    const isActive = currentFolderId === nodeId;

    return (
      <React.Fragment key={nodeId}>
        <TreeNodeRow
          level={level}
          active={isActive}
          onClick={() => navigateTo(nodeId)}
        >
          {hasChildren ? (
            <ExpanderBox
              expanded={isExpanded}
              onClick={(e) => {
                e.stopPropagation();
                toggleNodeExpand(nodeId);
              }}
            />
          ) : (
            <EmptyExpander />
          )}
          <img src={node.icon} alt="" className="node-icon" />
          <span className="node-name">{node.name}</span>
        </TreeNodeRow>
        {hasChildren && isExpanded && node.children.map(childId => (
          renderTreeNode(childId, level + 1)
        ))}
      </React.Fragment>
    );
  };

  // Render view mode items based on active mode
  function renderExplorerContent() {
    if (viewMode === 'Details') {
      return (
        <DetailsView>
          <DetailsHeader>
            <HeaderCell width="220px" onClick={() => handleHeaderClick('name')}>
              Name {sortBy === 'name' && (sortOrder === 'asc' ? '▲' : '▼')}
            </HeaderCell>
            <HeaderCell width="120px" onClick={() => handleHeaderClick('type')}>
              Type {sortBy === 'type' && (sortOrder === 'asc' ? '▲' : '▼')}
            </HeaderCell>
            <HeaderCell width="100px" onClick={() => handleHeaderClick('size')}>
              Total Size {sortBy === 'size' && (sortOrder === 'asc' ? '▲' : '▼')}
            </HeaderCell>
            <HeaderCell width="100px" onClick={() => handleHeaderClick('free')}>
              Free Space {sortBy === 'free' && (sortOrder === 'asc' ? '▲' : '▼')}
            </HeaderCell>
          </DetailsHeader>
          <DetailsScrollArea>
            {sortedGroups.map(group => (
              <GroupSection key={group.title}>
                <GroupHeader className="com__group__header">{group.title}</GroupHeader>
                {group.items.map(item => (
                  <DetailsRow
                    key={item.id}
                    selected={selectedItemId === item.id}
                    onClick={(e) => handleItemClick(e, item.id)}
                    onDoubleClick={() => handleItemDoubleClick(item)}
                  >
                    <DetailsCell width="220px" style={{ display: 'flex', alignItems: 'center' }}>
                      <img src={item.iconSmall} alt="" style={{ width: 16, height: 16, marginRight: 6, objectFit: 'contain' }} />
                      <span>{item.name}</span>
                    </DetailsCell>
                    <DetailsCell width="120px">{item.type}</DetailsCell>
                    <DetailsCell width="100px">{item.size}</DetailsCell>
                    <DetailsCell width="100px">{item.free}</DetailsCell>
                  </DetailsRow>
                ))}
              </GroupSection>
            ))}
          </DetailsScrollArea>
        </DetailsView>
      );
    }

    return (
      <ViewModeGrid mode={viewMode}>
        {sortedGroups.map(group => (
          <GroupSection key={group.title}>
            <GroupHeader className="com__group__header">{group.title}</GroupHeader>
            <ItemsGrid mode={viewMode}>
              {group.items.map(item => {
                if (viewMode === 'Tiles') {
                  return (
                    <TileCard
                      key={item.id}
                      selected={selectedItemId === item.id}
                      onClick={(e) => handleItemClick(e, item.id)}
                      onDoubleClick={() => handleItemDoubleClick(item)}
                    >
                      <img src={item.icon} alt="" className="tile-img" />
                      <div className="tile-text">
                        <div className="tile-title">{item.name}</div>
                        <div className="tile-desc">{item.type}</div>
                      </div>
                    </TileCard>
                  );
                }
                if (viewMode === 'Thumbnails') {
                  return (
                    <ThumbCard
                      key={item.id}
                      selected={selectedItemId === item.id}
                      onClick={(e) => handleItemClick(e, item.id)}
                      onDoubleClick={() => handleItemDoubleClick(item)}
                    >
                      <ThumbFrame selected={selectedItemId === item.id}>
                        <img src={item.icon} alt="" className="thumb-img" />
                      </ThumbFrame>
                      <div className="thumb-title">{item.name}</div>
                    </ThumbCard>
                  );
                }
                if (viewMode === 'Icons') {
                  return (
                    <IconCard
                      key={item.id}
                      selected={selectedItemId === item.id}
                      onClick={(e) => handleItemClick(e, item.id)}
                      onDoubleClick={() => handleItemDoubleClick(item)}
                    >
                      <img src={item.icon} alt="" className="icon-img" />
                      <div className="icon-title">{item.name}</div>
                    </IconCard>
                  );
                }
                if (viewMode === 'List') {
                  return (
                    <ListCard
                      key={item.id}
                      selected={selectedItemId === item.id}
                      onClick={(e) => handleItemClick(e, item.id)}
                      onDoubleClick={() => handleItemDoubleClick(item)}
                    >
                      <img src={item.iconSmall} alt="" className="list-img" />
                      <div className="list-title">{item.name}</div>
                    </ListCard>
                  );
                }
                return null;
              })}
            </ItemsGrid>
          </GroupSection>
        ))}
      </ViewModeGrid>
    );
  }

  return (
    <Div>
      <section className="com__toolbar">
        <div className="com__options">
          <WindowDropDowns
            items={dynamicDropDownData}
            onClickItem={onClickOptionItem}
          />
        </div>
        <img className="com__windows-logo" src={windows} alt="windows" />
      </section>
      <section className="com__function_bar">
        <div 
          className={canGoBack ? 'com__function_bar__button' : 'com__function_bar__button--disable'}
          onClick={handleBack}
        >
          <img className="com__function_bar__icon" src={back} alt="" />
          <span className="com__function_bar__text">Back</span>
          <div className="com__function_bar__arrow" />
        </div>
        <div 
          className={canGoForward ? 'com__function_bar__button' : 'com__function_bar__button--disable'}
          onClick={handleForward}
        >
          <img className="com__function_bar__icon" src={forward} alt="" />
          <div className="com__function_bar__arrow" />
        </div>
        <div 
          className={canGoUp ? 'com__function_bar__button' : 'com__function_bar__button--disable'}
          onClick={handleUpLevel}
        >
          <img className="com__function_bar__icon--normalize" src={up} alt="" />
        </div>
        <div className="com__function_bar__separate" />
        <div className="com__function_bar__button">
          <img
            className="com__function_bar__icon--normalize "
            src={search}
            alt=""
          />
          <span className="com__function_bar__text">Search</span>
        </div>
        <div 
          className={`com__function_bar__button ${showFoldersSidebar ? 'active' : ''}`}
          onClick={() => setShowFoldersSidebar(!showFoldersSidebar)}
        >
          <img
            className="com__function_bar__icon--normalize"
            src={folderOpen}
            alt=""
          />
          <span className="com__function_bar__text">Folders</span>
        </div>
        <div className="com__function_bar__separate" />
        {/* Custom Toolbar View Dropdown */}
        <div 
          ref={menuButtonRef}
          className={`com__function_bar__button ${viewMenuOpen ? 'active' : ''}`}
          onClick={() => setViewMenuOpen(!viewMenuOpen)}
          style={{ position: 'relative' }}
        >
          <img
            className="com__function_bar__icon--margin12"
            src={menu}
            alt=""
          />
          <div className="com__function_bar__arrow" />
          {viewMenuOpen && (
            <DropdownPositioner>
              <WindowDropDown
                onClick={(item) => {
                  setViewMode(item);
                  setViewMenuOpen(false);
                }}
                items={[
                  { type: 'item', text: 'Thumbnails', symbol: viewMode === 'Thumbnails' ? 'circle' : undefined },
                  { type: 'item', text: 'Tiles', symbol: viewMode === 'Tiles' ? 'circle' : undefined },
                  { type: 'item', text: 'Icons', symbol: viewMode === 'Icons' ? 'circle' : undefined },
                  { type: 'item', text: 'List', symbol: viewMode === 'List' ? 'circle' : undefined },
                  { type: 'item', text: 'Details', symbol: viewMode === 'Details' ? 'circle' : undefined },
                ]}
              />
            </DropdownPositioner>
          )}
        </div>
      </section>
      <section className="com__address_bar">
        <div className="com__address_bar__title">Address</div>
        <div className="com__address_bar__content">
          <img
            src={currentFolderData?.icon || computer}
            alt="folder"
            className="com__address_bar__content__img"
            style={{ width: 14, height: 14, marginRight: 4, objectFit: 'contain' }}
          />
          <div className="com__address_bar__content__text">
            {currentFolderData?.name || 'My Computer'}
          </div>
          <img
            src={dropdown}
            alt="dropdown"
            className="com__address_bar__content__img"
          />
        </div>
        <div className="com__address_bar__go">
          <img className="com__address_bar__go__img" src={go} alt="go" />
          <span className="com__address_bar__go__text">Go</span>
        </div>
      </section>
      <div className="com__content" onClick={handlePaneClick}>
        <div className="com__content__inner">
          {showFoldersSidebar ? (
            <FoldersSidebar>
              {renderTreeNode('desktop')}
            </FoldersSidebar>
          ) : (
            <div className="com__content__left">
              <div className="com__content__left__card">
                <div className="com__content__left__card__header">
                  <div className="com__content__left__card__header__text">
                    System Tasks
                  </div>
                  <img
                    src={pullup}
                    alt=""
                    className="com__content__left__card__header__img"
                  />
                </div>
                <div className="com__content__left__card__content">
                  <div className="com__content__left__card__row">
                    <img
                      className="com__content__left__card__img"
                      src={viewInfo}
                      alt="view"
                    />
                    <div className="com__content__left__card__text link">
                      View system information
                    </div>
                  </div>
                  <div className="com__content__left__card__row">
                    <img
                      className="com__content__left__card__img"
                      src={remove}
                      alt="remove"
                    />
                    <div className="com__content__left__card__text link">
                      Add or remove programs
                    </div>
                  </div>
                  <div className="com__content__left__card__row">
                    <img
                      className="com__content__left__card__img"
                      src={control}
                      alt="control"
                    />
                    <div className="com__content__left__card__text link">
                      Change a setting
                    </div>
                  </div>
                </div>
              </div>
              <div className="com__content__left__card">
                <div className="com__content__left__card__header">
                  <div className="com__content__left__card__header__text">
                    Other Places
                  </div>
                  <img
                    src={pullup}
                    alt=""
                    className="com__content__left__card__header__img"
                  />
                </div>
                <div className="com__content__left__card__content">
                  <div className="com__content__left__card__row" onClick={() => navigateTo('network_places')}>
                    <img
                      className="com__content__left__card__img"
                      src={network}
                      alt="network"
                    />
                    <div className="com__content__left__card__text link">
                      My Network Places
                    </div>
                  </div>
                  <div className="com__content__left__card__row" onClick={() => navigateTo('my_documents')}>
                    <img
                      className="com__content__left__card__img"
                      src={document}
                      alt="document"
                    />
                    <div className="com__content__left__card__text link">
                      My Documents
                    </div>
                  </div>
                  <div className="com__content__left__card__row" onClick={() => navigateTo('my_documents')}>
                    <img
                      className="com__content__left__card__img"
                      src={folderSmall}
                      alt="folder"
                    />
                    <div className="com__content__left__card__text link">
                      Shared Documents
                    </div>
                  </div>
                  <div className="com__content__left__card__row" onClick={() => navigateTo('control_panel')}>
                    <img
                      className="com__content__left__card__img"
                      src={control}
                      alt="control"
                    />
                    <div className="com__content__left__card__text link">
                      Control Panel
                    </div>
                  </div>
                </div>
              </div>
              <div className="com__content__left__card">
                <div className="com__content__left__card__header">
                  <div className="com__content__left__card__header__text">
                    Details
                  </div>
                  <img
                    src={pullup}
                    alt=""
                    className="com__content__left__card__header__img"
                  />
                </div>
                <div className="com__content__left__card__content">
                  <div className="com__content__left__card__row">
                    <iframe
                      title="ghbtn"
                      style={{ margin: '0 0 3px -1px', height: '30px' }}
                      src="https://ghbtns.com/github-btn.html?user=ShizukuIchi&repo=winXP&type=star&count=true&size=large"
                      frameBorder="0"
                      scrolling="0"
                      width="170px"
                      height="20px"
                    />
                  </div>
                  <div className="com__content__left__card__row">
                    <img
                      className="com__content__left__card__img"
                      src="https://cdn.iconscout.com/icon/free/png-256/medium-1425876-1205067.png"
                      alt="control"
                    />
                    <a
                      href="https://medium.com/@ShizukuIchi"
                      target="_blank"
                      rel="noreferrer"
                      className="com__content__left__card__text link"
                    >
                      Medium
                    </a>
                  </div>
                  <div className="com__content__left__card__row">
                    <img
                      className="com__content__left__card__img"
                      src={mine}
                      alt="control"
                    />
                    <a
                      href="https://github.com/ShizukuIchi/minesweeper"
                      target="_blank"
                      rel="noreferrer"
                      className="com__content__left__card__text link"
                    >
                      Minesweeper
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}
          <div className="com__content__right">
            {renderExplorerContent()}
          </div>
        </div>
      </div>
    </Div>
  );
}

/* ── Styled Components for Explorer Views ──────────────── */

const DropdownPositioner = styled.div`
  position: absolute;
  top: 100%;
  left: 0;
  z-index: 100;
  line-height: initial;
  color: #000;
`;

const FoldersSidebar = styled.div`
  width: 180px;
  height: 100%;
  background-color: #fff;
  border-right: 1px solid #aca899;
  overflow: auto;
  padding: 8px 4px;
  box-sizing: border-box;
  flex-shrink: 0;

  &::-webkit-scrollbar {
    width: 16px;
    height: 16px;
  }
  &::-webkit-scrollbar-track {
    background: #f0efe7;
    border-left: 1px solid #aca899;
  }
  &::-webkit-scrollbar-thumb {
    background: linear-gradient(to right, #dcd9cc, #eae8dd);
    border: 1px solid #7f7f7f;
  }
`;

const TreeNodeRow = styled.div`
  display: flex;
  align-items: center;
  height: 19px;
  padding-left: ${p => p.level * 16 + 4}px;
  cursor: default;
  font-size: 11px;
  font-family: Tahoma, Arial, sans-serif;
  color: #000;
  white-space: nowrap;

  .node-icon {
    width: 16px;
    height: 16px;
    margin-right: 4px;
    object-fit: contain;
  }

  .node-name {
    padding: 1px 2px;
    border: 1px solid transparent;
  }

  ${p => p.active && css`
    .node-name {
      background-color: #316ac5;
      color: #fff;
      border: 1px dashed #fff;
    }
  `}

  &:hover {
    ${p => !p.active && css`
      .node-name {
        background-color: #e5f3ff;
        border: 1px solid #7f9db9;
      }
    `}
  }
`;

const ExpanderBox = styled.div`
  width: 9px;
  height: 9px;
  border: 1px solid #808080;
  background-color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 8px;
  font-family: monospace;
  font-weight: bold;
  color: #000;
  line-height: 9px;
  margin-right: 6px;
  cursor: pointer;
  user-select: none;
  flex-shrink: 0;

  &:before {
    content: '${p => (p.expanded ? '−' : '+')}';
  }
`;

const EmptyExpander = styled.div`
  width: 11px;
  margin-right: 6px;
  flex-shrink: 0;
`;

const ViewModeGrid = styled.div`
  height: 100%;
  overflow-y: auto;
  background-color: #fff;
  flex: 1;
  padding: 12px;
  
  &::-webkit-scrollbar {
    width: 16px;
  }
  &::-webkit-scrollbar-track {
    background: #f0efe7;
    border-left: 1px solid #aca899;
  }
  &::-webkit-scrollbar-thumb {
    background: linear-gradient(to right, #dcd9cc, #eae8dd);
    border: 1px solid #7f7f7f;
  }
`;

const GroupSection = styled.div`
  margin-bottom: 24px;
`;

const GroupHeader = styled.div`
  width: 100%;
  font-weight: 700;
  font-size: 11px;
  color: #0c327d;
  padding: 2px 0 3px 12px;
  margin-bottom: 12px;
  position: relative;
  
  &:after {
    content: '';
    display: block;
    background: linear-gradient(to right, #70bfff 0%, #fff 100%);
    position: absolute;
    bottom: 0;
    left: 0;
    height: 1px;
    width: 90%;
  }
`;

const ItemsGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  padding: 0 10px;
  gap: 16px;
  
  ${p => p.mode === 'List' && css`
    flex-direction: column;
    max-height: 320px;
    align-content: flex-start;
    gap: 4px 20px;
  `}
`;

/* Tiles View Styling */
const TileCard = styled.div`
  display: flex;
  align-items: center;
  width: 210px;
  height: 52px;
  padding: 3px;
  border: 1px solid transparent;
  border-radius: 3px;
  cursor: default;
  background-color: transparent;
  box-sizing: border-box;

  .tile-img {
    width: 38px;
    height: 38px;
    margin-right: 8px;
    flex-shrink: 0;
    object-fit: contain;
  }

  .tile-text {
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  .tile-title {
    font-size: 11px;
    font-weight: bold;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    color: #000;
  }

  .tile-desc {
    font-size: 10px;
    color: #7f7f7f;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  ${p => p.selected && css`
    background-color: #316ac5;
    border-color: #316ac5;
    
    .tile-title { color: #fff; }
    .tile-desc { color: rgba(255, 255, 255, 0.7); }
  `}

  &:hover {
    ${p => !p.selected && css`
      border-color: #7f9db9;
      background-color: #e5f3ff;
    `}
  }
`;

/* Thumbnails View Styling */
const ThumbCard = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 96px;
  cursor: default;
  margin-bottom: 8px;

  .thumb-title {
    font-size: 10px;
    text-align: center;
    word-break: break-word;
    margin-top: 4px;
    max-width: 90px;
    padding: 1px 3px;
    border: 1px solid transparent;
    color: #000;
    
    ${p => p.selected && css`
      background-color: #316ac5;
      color: #fff;
      border: 1px dashed #fff;
    `}
  }
`;

const ThumbFrame = styled.div`
  width: 80px;
  height: 80px;
  background-color: #fff;
  border: 1px solid #aca899;
  box-shadow: inset 1px 1px 2px rgba(0,0,0,0.05), 1px 1px 1px rgba(0,0,0,0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;

  .thumb-img {
    max-width: 48px;
    max-height: 48px;
    object-fit: contain;
  }

  ${p => p.selected && css`
    border-color: #316ac5;
    background-color: #d1e5f2;
    box-shadow: 0px 0px 0px 1px #316ac5;
  `}
`;

/* Icons View Styling */
const IconCard = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 80px;
  cursor: default;
  margin-bottom: 8px;

  .icon-img {
    width: 32px;
    height: 32px;
    object-fit: contain;
  }

  .icon-title {
    font-size: 11px;
    text-align: center;
    word-break: break-word;
    margin-top: 4px;
    max-width: 75px;
    padding: 1px 3px;
    border: 1px solid transparent;
    color: #000;

    ${p => p.selected && css`
      background-color: #316ac5;
      color: #fff;
      border: 1px dashed #fff;
    `}
  }
`;

/* List View Styling */
const ListCard = styled.div`
  display: flex;
  align-items: center;
  width: 170px;
  height: 20px;
  padding: 1px 4px;
  border: 1px solid transparent;
  border-radius: 2px;
  cursor: default;
  box-sizing: border-box;

  .list-img {
    width: 16px;
    height: 16px;
    margin-right: 6px;
    object-fit: contain;
  }

  .list-title {
    font-size: 11px;
    color: #000;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  ${p => p.selected && css`
    background-color: #316ac5;
    border-color: #316ac5;
    .list-title { color: #fff; }
  `}

  &:hover {
    ${p => !p.selected && css`
      border-color: #7f9db9;
      background-color: #e5f3ff;
    `}
  }
`;

/* Details View Layout Styling */
const DetailsView = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  background-color: #fff;
  overflow: hidden;
`;

const DetailsHeader = styled.div`
  display: flex;
  background-color: #ece9d8;
  border-bottom: 1px solid #aca899;
  height: 21px;
  box-sizing: border-box;
  flex-shrink: 0;
`;

const HeaderCell = styled.div`
  width: ${p => p.width};
  padding: 2px 8px;
  font-size: 11px;
  font-family: Tahoma, sans-serif;
  color: #000;
  border-right: 1px solid #aca899;
  border-top: 1px solid #fff;
  border-left: 1px solid #fff;
  background: linear-gradient(to bottom, #fcfbfa 0%, #ece9d8 100%);
  display: flex;
  align-items: center;
  cursor: default;
  user-select: none;
  box-sizing: border-box;
  white-space: nowrap;
  overflow: hidden;

  &:hover {
    background: linear-gradient(to bottom, #fff 0%, #eae7d6 100%);
  }

  &:active {
    background: #eae7d6;
    border-top: 1px solid #aca899;
    border-left: 1px solid #aca899;
    border-right: 1px solid #fff;
    border-bottom: 1px solid #fff;
  }
`;

const DetailsScrollArea = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 10px 0;
  
  &::-webkit-scrollbar {
    width: 16px;
  }
  &::-webkit-scrollbar-track {
    background: #f0efe7;
    border-left: 1px solid #aca899;
  }
  &::-webkit-scrollbar-thumb {
    background: linear-gradient(to right, #dcd9cc, #eae8dd);
    border: 1px solid #7f7f7f;
  }
`;

const DetailsRow = styled.div`
  display: flex;
  height: 20px;
  align-items: center;
  background-color: transparent;
  cursor: default;
  box-sizing: border-box;
  color: #000;

  &:hover {
    background-color: #f1f5fa;
  }

  ${p => p.selected && css`
    background-color: #316ac5 !important;
    color: #fff !important;
  `}
`;

const DetailsCell = styled.div`
  width: ${p => p.width};
  padding: 0 8px;
  font-size: 11px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  box-sizing: border-box;
`;

const Div = styled.div`
  height: 100%;
  width: 100%;
  position: absolute;
  display: flex;
  overflow: hidden;
  flex-direction: column;
  background: linear-gradient(to right, #edede5 0%, #ede8cd 100%);
  .com__toolbar {
    position: relative;
    display: flex;
    align-items: center;
    line-height: 100%;
    height: 24px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.7);
    flex-shrink: 0;
  }
  .com__options {
    height: 23px;
    border-bottom: 1px solid rgba(0, 0, 0, 0.1);
    border-right: 1px solid rgba(0, 0, 0, 0.1);
    padding: 1px 0 1px 2px;
    border-left: 0;
    flex: 1;
  }
  .com__windows-logo {
    height: 100%;
    border-left: 1px solid white;
    border-bottom: 1px solid rgba(0, 0, 0, 0.1);
  }
  .com__function_bar {
    height: 36px;
    display: flex;
    align-items: center;
    font-size: 11px;
    padding: 1px 3px 0;
    border-bottom: 1px solid rgba(0, 0, 0, 0.1);
    flex-shrink: 0;
  }
  .com__function_bar__button {
    display: flex;
    height: 100%;
    align-items: center;
    border: 1px solid rgba(0, 0, 0, 0);
    border-radius: 3px;
    cursor: default;
    &:hover {
      border: 1px solid rgba(0, 0, 0, 0.1);
      box-shadow: inset 0 -1px 1px rgba(0, 0, 0, 0.1);
    }
    &:hover:active, &.active {
      border: 1px solid rgb(185, 185, 185);
      background-color: #dedede;
      box-shadow: inset 0 -1px 1px rgba(255, 255, 255, 0.7);
      & > * {
        transform: translate(1px, 1px);
      }
    }
  }
  .com__function_bar__button--disable {
    filter: grayscale(1);
    opacity: 0.5;
    display: flex;
    height: 100%;
    align-items: center;
    border: 1px solid rgba(0, 0, 0, 0);
    pointer-events: none;
  }
  .com__function_bar__text {
    margin-right: 4px;
  }
  .com__function_bar__icon {
    height: 30px;
    width: 30px;
    &--normalize {
      height: 22px;
      width: 22px;
      margin: 0 4px 0 1px;
    }
    &--margin12 {
      height: 22px;
      width: 22px;
      margin: 0 1px 0 2px;
    }
  }
  .com__function_bar__separate {
    height: 90%;
    width: 1px;
    background-color: rgba(0, 0, 0, 0.2);
    margin: 0 2px;
  }
  .com__function_bar__arrow {
    height: 100%;
    display: flex;
    align-items: center;
    margin: 0 4px;
    &:before {
      content: '';
      display: block;
      border-width: 3px 3px 0;
      border-color: #000 transparent;
      border-style: solid;
    }
  }
  .com__address_bar {
    flex-shrink: 0;
    border-top: 1px solid rgba(255, 255, 255, 0.7);
    height: 20px;
    font-size: 11px;
    display: flex;
    align-items: center;
    padding: 0 2px;
    box-shadow: inset 0 -2px 3px -1px #b0b0b0;
  }
  .com__address_bar__title {
    line-height: 100%;
    color: rgba(0, 0, 0, 0.5);
    padding: 5px;
  }
  .com__address_bar__content {
    border: rgba(122, 122, 255, 0.6) 1px solid;
    height: 100%;
    display: flex;
    flex: 1;
    align-items: center;
    background-color: white;
    position: relative;
    &__img {
      width: 14px;
      height: 14px;
    }
    &__img:last-child {
      width: 15px;
      height: 15px;
      right: 1px;
      position: absolute;
    }
    &__img:last-child:hover {
      filter: brightness(1.1);
    }
    &__text {
      white-space: nowrap;
      position: absolute;
      left: 16px;
      right: 17px;
    }
  }
  .com__address_bar__go {
    display: flex;
    align-items: center;
    padding: 0 18px 0 5px;
    height: 100%;
    position: relative;
    &__img {
      height: 95%;
      border: 1px solid rgba(255, 255, 255, 0.2);
      margin-right: 3px;
    }
  }
  .com__content {
    flex: 1;
    border: 1px solid rgba(0, 0, 0, 0.4);
    border-top-width: 0;
    background-color: #f1f1f1;
    overflow: auto;
    font-size: 11px;
    position: relative;
  }
  .com__content__inner {
    display: flex;
    height: 100%;
    overflow: auto;
  }
  .com__content__left {
    width: 180px;
    height: 100%;
    background: linear-gradient(to bottom, #748aff 0%, #4057d3 100%);
    overflow: auto;
    padding: 10px;
    flex-shrink: 0;
  }
  .com__content__left__card {
    border-top-left-radius: 3px;
    border-top-right-radius: 3px;
    width: 100%;
    overflow: hidden;
  }
  .com__content__left__card:not(:last-child) {
    margin-bottom: 12px;
  }
  .com__content__left__card__header {
    display: flex;
    align-items: center;
    height: 23px;
    padding-left: 11px;
    padding-right: 2px;
    cursor: pointer;
    background: linear-gradient(
      to right,
      rgb(240, 240, 255) 0,
      rgb(240, 240, 255) 30%,
      rgb(168, 188, 255) 100%
    );
  }
  .com__content__left__card__header:hover {
    & .com__content__left__card__header__text {
      color: #1c68ff;
    }
  }
  .com__content__left__card__header__text {
    font-weight: 700;
    color: #0c327d;
    flex: 1;
  }
  .com__content__left__card__header__img {
    width: 18px;
    height: 18px;
    filter: drop-shadow(1px 1px 3px rgba(0, 0, 0, 0.3));
  }
  .com__content__left__card__content {
    padding: 5px 10px;
    background: linear-gradient(
      to right,
      rgb(180, 200, 251) 0%,
      rgb(164, 185, 251) 50%,
      rgb(180, 200, 251) 100%
    );
    background-color: rgba(198, 211, 255, 0.87);
  }
  .com__content__left__card__row {
    display: flex;
    margin-bottom: 2px;
  }
  .com__content__left__card__img {
    width: 14px;
    height: 14px;
    margin-right: 5px;
  }
  .com__content__left__card__text {
    font-size: 10px;
    line-height: 14px;
    color: #0c327d;
    &.black {
      color: #000;
    }
    &.bold {
      font-weight: bold;
    }
    &.link:hover {
      cursor: pointer;
      color: #2b72ff;
      text-decoration: underline;
    }
  }
  .com__content__right {
    height: 100%;
    overflow: auto;
    background-color: #fff;
    flex: 1;
  }
`;

export default MyComputer;
