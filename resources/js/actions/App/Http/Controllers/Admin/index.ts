import ArticleController from './ArticleController'
import UserController from './UserController'
import RegulationController from './RegulationController'
import SniStandardController from './SniStandardController'
import SkkniStandardController from './SkkniStandardController'
import RoutineProgramController from './RoutineProgramController'
import RoutineRecordingUploadController from './RoutineRecordingUploadController'
import RoutineSessionController from './RoutineSessionController'
import CategoryController from './CategoryController'
import TagController from './TagController'
import FaqController from './FaqController'
import HelpGuideController from './HelpGuideController'
import ContactMessageController from './ContactMessageController'
import AuditLogController from './AuditLogController'

const Admin = {
    ArticleController: Object.assign(ArticleController, ArticleController),
    UserController: Object.assign(UserController, UserController),
    RegulationController: Object.assign(RegulationController, RegulationController),
    SniStandardController: Object.assign(SniStandardController, SniStandardController),
    SkkniStandardController: Object.assign(SkkniStandardController, SkkniStandardController),
    RoutineProgramController: Object.assign(RoutineProgramController, RoutineProgramController),
    RoutineRecordingUploadController: Object.assign(RoutineRecordingUploadController, RoutineRecordingUploadController),
    RoutineSessionController: Object.assign(RoutineSessionController, RoutineSessionController),
    CategoryController: Object.assign(CategoryController, CategoryController),
    TagController: Object.assign(TagController, TagController),
    FaqController: Object.assign(FaqController, FaqController),
    HelpGuideController: Object.assign(HelpGuideController, HelpGuideController),
    ContactMessageController: Object.assign(ContactMessageController, ContactMessageController),
    AuditLogController: Object.assign(AuditLogController, AuditLogController),
}

export default Admin