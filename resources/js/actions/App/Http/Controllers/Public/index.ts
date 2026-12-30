import HomeController from './HomeController'
import K3ServiceController from './K3ServiceController'
import K3DocumentCatalogController from './K3DocumentCatalogController'
import StaticInformationController from './StaticInformationController'
import EdukasiK3Controller from './EdukasiK3Controller'
import ArticleController from './ArticleController'
import OrganizationStructureController from './OrganizationStructureController'
import AboutController from './AboutController'
import ContactController from './ContactController'
import HelpGuideController from './HelpGuideController'
import FaqController from './FaqController'
import SitemapController from './SitemapController'

const Public = {
    HomeController: Object.assign(HomeController, HomeController),
    K3ServiceController: Object.assign(K3ServiceController, K3ServiceController),
    K3DocumentCatalogController: Object.assign(K3DocumentCatalogController, K3DocumentCatalogController),
    StaticInformationController: Object.assign(StaticInformationController, StaticInformationController),
    EdukasiK3Controller: Object.assign(EdukasiK3Controller, EdukasiK3Controller),
    ArticleController: Object.assign(ArticleController, ArticleController),
    OrganizationStructureController: Object.assign(OrganizationStructureController, OrganizationStructureController),
    AboutController: Object.assign(AboutController, AboutController),
    ContactController: Object.assign(ContactController, ContactController),
    HelpGuideController: Object.assign(HelpGuideController, HelpGuideController),
    FaqController: Object.assign(FaqController, FaqController),
    SitemapController: Object.assign(SitemapController, SitemapController),
}

export default Public