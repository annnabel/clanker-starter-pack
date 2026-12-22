import { subscriptions } from "./subscriptions/module";
import type { Module } from "./types";

/** Every module in the app. Add new ones here and they appear in the menu and home page. */
export const modules: Module[] = [subscriptions];
