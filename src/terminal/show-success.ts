import { log } from '@clack/prompts'
import type { ShowMessageOptions } from '../types/functions.js'
import { writeLog } from '../_private/terminal-helpers.js'

/**
 * Prints a success message to stdout using Clack's `log.success`.
 *
 * @param {string | ShowMessageOptions} opts - The message as a plain string, or an options object.
 * @param {string} opts.message - The message text to display.
 * @param {number} [opts.linesBefore] - The number of lines printed before the message (default: 1).
 * @param {Writable} [opts.output] - Custom output stream (default: process.stdout).
 * @param {InspectColor} [opts.color] - Optional color/style for the text, as accepted by `styleText` from `node:util` (default: green).
 */
export function showSuccess(opts: string | ShowMessageOptions): void {
  writeLog(log.success, opts, { color: 'green' })
}
