<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Character;
use App\Models\Event;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        User::factory()->create([
            'name' => 'admin',
            'email' => 'admin@admin',
            'password' => Hash::make('12345678'),
        ]);

        Character::updateOrCreate(
            ['name' => 'Mela'],
            [
                'description' => 'A mysterious young adventurer blessed with extraordinary luck and unwavering faith. Though her physical strength and magical abilities are still developing, her determination and hidden potential make her a promising hero. With courage in her heart and destiny ahead, Mela begins her journey into an unknown world filled with monsters, treasures, ancient magic, and unexpected adventures',
                'stats' => [
                    'Health' => '10',
                    'Max Health' => '10',
                    'Damage' => '1',
                    'Ability' => '1',
                    'Dodge' => '5',
                    'Critical Chance' => '5',
                    'Critical Value' => '2',
                    'Block Chance' => '5',
                    'Block Value' => '10',
                    'Magic' => '10',
                    'Gold' => '0',
                    'XP' => '0',
                    'Faith' => '100',
                    'Luck' => '100',
                ],

                'images' => [
                    'public/Character/Mela_1',
                    'public/Character/Mela_2',
                    'public/Character/Mela_3',
                ],
            ]
        );

        $events = [
            [
                'name' => 'Monster Encounter',
                'type' => 'Encounter',
                'description' => 'A dangerous creature appears before you! Prepare for battle, defeat the monster, and claim rewards such as gold, experience, and rare treasures. Be careful, as every encounter could be your last.',
            ],
            [
                'name' => 'Merchant',
                'type' => 'Shop',
                'description' => 'A traveling merchant has set up a temporary shop along your journey. Browse their collection of potions, equipment, magical items, and other useful supplies. Spend your gold wisely, as you never know when you will find another merchant.',
            ],
            [
                'name' => 'Fountain',
                'type' => 'Fountain',
                'description' => 'You discover a mysterious fountain glowing with magical energy. Its enchanted waters may restore your health and mana, grant temporary blessings, or bring unexpected consequences. Will you drink from its waters?',
            ],
            [
                'name' => 'Lucky Event',
                'type' => 'Festival',
                'description' => 'A mysterious festival of fortune awaits! Test your luck through exciting random events that may reward you with gold, treasures, blessings, and rare items. Fortune favors the bold, but not everyone leaves lucky.',
            ],
            [
                'name' => 'Challenge',
                'type' => 'Challenge',
                'description' => 'A mysterious challenge stands before you. Prove your strength, intelligence, courage, or luck by completing a special trial. Successful adventurers may receive valuable rewards, while failure could come at a cost.',
            ],
            [
                'name' => 'Windfall',
                'type' => 'Others',
                'description' => 'You stumble upon a small windfall and receive 10 gold and 10 XP.',
            ],
        ];

        foreach ($events as $event) {
            Event::updateOrCreate(
                ['name' => $event['name']],
                $event
            );
        }
    }
}
