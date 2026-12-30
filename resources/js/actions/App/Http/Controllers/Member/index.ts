import AccountStatusController from './AccountStatusController'
import DashboardController from './DashboardController'
import FavoriteController from './FavoriteController'
import RoutineEventController from './RoutineEventController'

const Member = {
    AccountStatusController: Object.assign(AccountStatusController, AccountStatusController),
    DashboardController: Object.assign(DashboardController, DashboardController),
    FavoriteController: Object.assign(FavoriteController, FavoriteController),
    RoutineEventController: Object.assign(RoutineEventController, RoutineEventController),
}

export default Member