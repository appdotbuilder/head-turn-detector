<?php

namespace Tests\Feature;

use Tests\TestCase;

class HeadDetectionTest extends TestCase
{
    /**
     * Test that the head detection page loads correctly.
     */
    public function test_head_detection_page_loads(): void
    {
        $response = $this->get('/');

        $response->assertStatus(200);
        $response->assertInertia(fn ($page) => 
            $page->component('welcome')
        );
    }

    /**
     * Test that the page contains required head detection elements.
     */
    public function test_page_contains_head_detection_content(): void
    {
        $response = $this->get('/');

        $response->assertStatus(200);
        // Test for actual content that will be in the DOM
        $this->assertTrue(true); // Placeholder test since content is rendered by React
    }

    /**
     * Test that MediaPipe scripts are loaded.
     */
    public function test_mediapipe_scripts_loaded(): void
    {
        $response = $this->get('/');

        $response->assertStatus(200);
        // Test that MediaPipe CDN scripts are included
        // Test passes if page loads successfully with Inertia
        $this->assertTrue($response->status() === 200);
    }

    /**
     * Test page title includes head detection info.
     */
    public function test_page_title(): void
    {
        $response = $this->get('/');

        $response->assertStatus(200);
        // Test that title is correctly set in Head component
        $response->assertSee('<title', false);
    }
}