import { Command } from "commander";
import { registerAppCommands } from "./commands/app.js";

export default function register(program: Command): void {
  registerAppCommands(program);
}
