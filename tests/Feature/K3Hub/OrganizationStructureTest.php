<?php

namespace Tests\Feature\K3Hub;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Schema;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class OrganizationStructureTest extends TestCase
{
    use RefreshDatabase;

    public function test_organization_members_table_is_removed_and_ministry_structure_renders_without_employee_names(): void
    {
        $this->seed();

        $this->assertFalse(Schema::hasTable('organization_members'));

        $this->get(route('struktur-organisasi'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('struktur-organisasi')
                ->has('leadership', 2)
                ->has('secretariatAndInspection', 2)
                ->has('directoratesGeneral', 4)
                ->has('supportingUnits', 3)
                ->where('directoratesGeneral.3.isK3Focus', true)
                ->where('directoratesGeneral.3.shortTitle', 'Ditjen Binwasnaker & K3')
                ->missing('director')
                ->missing('units')
            );

        $this->get(route('tentang'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('tentang')
                ->has('bidangList', 4)
                ->missing('organizationSummary')
            );
    }

    public function test_legacy_unit_detail_and_admin_organization_routes_return_not_found(): void
    {
        $this->get('/struktur-organisasi/keselamatan-kerja')->assertNotFound();
        $this->get('/struktur-organisasi/tata-usaha')->assertNotFound();
        $this->get('/admin/struktur-organisasi')->assertNotFound();
    }
}
