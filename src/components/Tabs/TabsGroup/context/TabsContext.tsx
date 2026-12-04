import { useState, useMemo, useCallback, ReactNode } from "react";
import { TabsContext, TabVariant, TabsContextValue } from "./useTabsContext";

/**
 * Props for the TabsProvider component
 */
export interface TabsProviderProps {
  variant: TabVariant;
  defaultActiveTab: string;
  value?: string;
  onChange?: (value: string) => void;
  children: ReactNode;
  groupId?: string;
}

// Re-export types for convenience
export type { TabsContextValue, TabVariant } from "./useTabsContext";

/**
 * Provider component for tabs context
 * Manages the active tab state and variant
 * Supports both controlled and uncontrolled modes
 *
 * @component
 * @example
 * <TabsProvider variant="pill" defaultActiveTab={0}>
 *   <TabList>...</TabList>
 * </TabsProvider>
 */
export const TabsProvider = ({
  variant,
  defaultActiveTab,
  value,
  onChange,
  children,
  groupId,
}: TabsProviderProps) => {
  const [internalActiveTab, setInternalActiveTab] =
    useState<string>(defaultActiveTab);

  const isControlled = value !== undefined;
  const activeTab = isControlled ? value : internalActiveTab;

  const handleSetActiveTab = useCallback(
    (newValue: string) => {
      if (!isControlled) {
        setInternalActiveTab(newValue);
      }

      if (onChange) {
        onChange(newValue);
      }
    },
    [isControlled, onChange]
  );

  const contextValue = useMemo<TabsContextValue>(
    () => ({
      variant,
      activeTab,
      setActiveTab: handleSetActiveTab,
      groupId,
    }),
    [variant, activeTab, handleSetActiveTab, groupId]
  );

  return (
    <TabsContext.Provider value={contextValue}>{children}</TabsContext.Provider>
  );
};
