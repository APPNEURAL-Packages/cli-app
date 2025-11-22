import { Command } from "commander";

export function registerAppCommands(program: Command) {
  // Only register the 'app' group, do not add any subcommands here.
  program.command("app").description("App related commands");
}
