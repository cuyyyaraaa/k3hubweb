import Public from './Public'
import Member from './Member'
import Admin from './Admin'
import Settings from './Settings'

const Controllers = {
    Public: Object.assign(Public, Public),
    Member: Object.assign(Member, Member),
    Admin: Object.assign(Admin, Admin),
    Settings: Object.assign(Settings, Settings),
}

export default Controllers