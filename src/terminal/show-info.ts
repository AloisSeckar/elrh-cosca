import { log } from '@clack/prompts'
import type { ShowMessageOptions } from '../types/functions.js'
import { writeLog } from '../_private/terminal-helpers.js'

/**
 * Prints an info message to stdout using Clack's `log.info`.
 *
 * @param {string | ShowMessageOptions} opts - The message as a plain string, or an options object.
 * @param {string} opts.message - The message text to display.
 * @param {number} [opts.linesBefore] - The number of lines printed before the message (default: 1).
 * @param {Writable} [opts.output] - Custom output stream (default: process.stdout).
 * @param {InspectColor} [opts.color] - Optional color/style for the text, as accepted by `styleText` from `node:util` (default: white).
 */
export function showInfo(opts: string | ShowMessageOptions): void {
  writeLog(log.info, opts, { color: 'white' })
}
