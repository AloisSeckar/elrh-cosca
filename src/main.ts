import { getPackageManager } from './checks/get-package-manager.js'
import { hasJsonKey } from './checks/has-json-key.js'
import { hasText } from './checks/has-text.js'
import { hasYamlKey } from './checks/has-yaml-key.js'
import { pathExists } from './checks/path-exists.js'
import { createFileFromTemplate } from './functions/create-file-from-template.js'
import { createFileFromWebTemplate } from './functions/create-file-from-web-template.js'
import { deletePath } from './functions/delete-path.js'
import { removeFromJsonFile } from './functions/remove-from-json-file.js'
import { removeFromTextFile } from './functions/remove-from-text-file.js'
import { removeFromYamlFile } from './functions/remove-from-yaml-file.js'
import { updateConfigFile } from './functions/update-config-file.js'
import { updateJsonFile } from './functions/update-json-file.js'
import { updateTextFile } from './functions/update-text-file.js'
import { updateYamlFile } from './functions/update-yaml-file.js'
import { promptUser } from './terminal/prompt-user.js'
import { showDebug } from './terminal/show-debug.js'
import { showError } from './terminal/show-error.js'
import { showInfo } from './terminal/show-info.js'
import { showMessage } from './terminal/show-message.js'
import { showSuccess } from './terminal/show-success.js'
import { showWarning } from './terminal/show-warning.js'
import { getEnvValue } from './utils/get-env-value.js'
import { parseQualifiedPath } from './utils/parse-qualified-path.js'
import { resolvePackagePath } from './utils/resolve-package-path.js'

export type {
  FilePathOptions,
  FileOperationOptions,
  HasJsonKeyOptions,
  HasTextOptions,
  HasYamlKeyOptions,
  CreateFileFromTemplateOptions,
  CreateFileFromWebTemplateOptions,
  RemoveFromJsonFileOptions,
  RemoveFromTextFileOptions,
  RemoveFromYamlFileOptions,
  UpdateConfigFileOptions,
  UpdateJsonFileOptions,
  UpdateTextFileOptions,
  UpdateYamlFileOptions,
  PromptUserOptions,
  PromptUserPolarOptions,
  PromptUserMultiOptions,
  TerminalOutputOptions,
  ShowMessageOptions,
  GetEnvValueOptions,
  ParseQualifiedPathOptions,
  ResolvePackagePathOptions,
} from './types/functions.js'

export {
  //  file-content checks
  getPackageManager,
  hasJsonKey,
  hasText,
  hasYamlKey,
  pathExists,
  // file-manipulation functions
  createFileFromTemplate,
  createFileFromWebTemplate,
  deletePath,
  removeFromJsonFile,
  removeFromTextFile,
  removeFromYamlFile,
  updateConfigFile,
  updateJsonFile,
  updateTextFile,
  updateYamlFile,
  // terminal helpers
  promptUser,
  showDebug,
  showError,
  showInfo,
  showMessage,
  showSuccess,
  showWarning,
  // other utils
  getEnvValue,
  parseQualifiedPath,
  resolvePackagePath,
}
