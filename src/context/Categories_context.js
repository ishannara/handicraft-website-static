import React, { createContext, useState, useRef } from "react";

export const CategoryContext = createContext();

export const CategoryProvider = ({ children }) => {
  const [activeTab, setActiveTab] = useState(0);
  const tabSectionRef = useRef(null);

  // Jab Category card par click hoga tab yeh chalega
  const openCategoryTab = (tabIndex) => {
    setActiveTab(tabIndex);
    tabSectionRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <CategoryContext.Provider
      value={{ activeTab, setActiveTab, tabSectionRef, openCategoryTab }}
    >
      {children}
    </CategoryContext.Provider>
  );
};
