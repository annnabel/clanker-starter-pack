export type Module = {
  /** The page address, such as "/subscriptions". */
  href: string;
  name: string;
  description: string;
  /** One line for the home page, or null if the module's table does not exist yet. */
  headline: () => Promise<string | null>;
};
