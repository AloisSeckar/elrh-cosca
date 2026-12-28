// Issue #39: ensure published declarations resolve under both TypeScript module resolvers.
import { showMessage, type ShowMessageOptions } from 'elrh-cosca'

const messageOptions: ShowMessageOptions = { message: 'Type declarations resolve.' }
const showMessageWithOptions: (opts: string | ShowMessageOptions) => void = showMessage

showMessageWithOptions(messageOptions)
