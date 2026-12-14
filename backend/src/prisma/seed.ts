import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding Craft Barbershop database...');

  // 1. Seed Admin (dino911 / dino911dad)
  const newPasswordHash = await bcrypt.hash('dino911dad', 10);
  const dinoAdmin = await prisma.admin.findFirst({
    where: {
      OR: [
        { email: 'dino911' },
        { email: 'dino911@barber.uz' },
        { email: 'admin@barber.uz' },
      ],
    },
  });

  if (dinoAdmin) {
    await prisma.admin.update({
      where: { id: dinoAdmin.id },
      data: {
        email: 'dino911',
        passwordHash: newPasswordHash,
      },
    });
    console.log('Admin login verified: dino911');
  } else {
    await prisma.admin.create({
      data: {
        email: 'dino911',
        passwordHash: newPasswordHash,
        role: 'ADMIN',
      },
    });
    console.log('Admin created: dino911');
  }

  // 2. Seed / Update Official Craft Barbershop Settings
  const craftSettingsData = {
    shopName: 'Craft Barbershop',
    logo: '/images/craft/craft-logo.jpg',
    address: "Toshkent shahar, Shayxontohur tumani, Bunyodkor shoh ko'chasi, 8G",
    phone: '+998 77 205 99 99',
    yandexMapsUrl: 'https://yandex.uz/maps/org/craft/155360212237/',
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Craft+Barbershop+Bunyodkor+8G+Tashkent',
    openingHours: 'Har kuni: 09:00 - 22:00',
    instagramUrl: 'https://www.instagram.com/craft_barbershop/',
    telegramUrl: '',
    description:
      "Sizning imidjingiz — bizning san'atimiz. Bunyodkor shoh ko'chasi 8G manzilida joylashgan zamonaviy erkaklar barbershopi.",
  };

  const existingSettings = await prisma.shopSettings.findFirst();
  if (!existingSettings) {
    await prisma.shopSettings.create({
      data: {
        id: 'default',
        ...craftSettingsData,
      },
    });
    console.log('Craft Barbershop settings created.');
  } else {
    await prisma.shopSettings.update({
      where: { id: existingSettings.id },
      data: craftSettingsData,
    });
    console.log('Craft Barbershop settings updated.');
  }

  // 3. Deactivate old unrelated sample barbers
  await prisma.barber.updateMany({
    where: {
      fullName: {
        in: ['Sardor Alimov', 'Jasur Toshmatov', 'Azizbek Karimov', 'Farrux Normatov'],
      },
    },
    data: { isActive: false },
  });

  // Seed verified Craft Barbershop barbers (only verified names from public reviews/mentions; no invented experience/portraits)
  const barbersData = [
    {
      fullName: 'Javlon',
      phone: '+998 77 205 99 99',
      image: '/images/craft/barber-placeholder.svg',
      experience: 'Craft Barbershop Ustasi',
      description:
        "Yandex Maps sharhlarida mijozlar tomonidan alohida e'tirof etilgan Craft Barbershop ustasi. Batafsil ma'lumotlar admin panel orqali tahrirlanishi mumkin.",
    },
    {
      fullName: 'Kozim',
      phone: '+998 77 205 99 99',
      image: '/images/craft/barber-placeholder.svg',
      experience: 'Craft Barbershop Stilisti',
      description:
        "Mijozlar tomonidan professional stilist sifatida tavsiya etilgan Craft Barbershop ustasi. Batafsil ma'lumotlar admin panel orqali tahrirlanishi mumkin.",
    },
    {
      fullName: 'Begzod',
      phone: '+998 77 205 99 99',
      image: '/images/craft/barber-placeholder.svg',
      experience: 'Craft Barbershop Ustasi',
      description:
        "Craft Barbershop jamoasining Yandex Maps sharhlarida tilga olingan ustasi. Batafsil ma'lumotlar admin panel orqali tahrirlanishi mumkin.",
    },
    {
      fullName: 'Bexruz',
      phone: '+998 77 205 99 99',
      image: '/images/craft/barber-placeholder.svg',
      experience: 'Craft Barbershop Ustasi',
      description:
        "Craft Barbershop jamoasining Yandex Maps sharhlarida tilga olingan ustasi. Batafsil ma'lumotlar admin panel orqali tahrirlanishi mumkin.",
    },
  ];

  for (const b of barbersData) {
    let barber = await prisma.barber.findFirst({
      where: { fullName: b.fullName },
    });

    if (!barber) {
      barber = await prisma.barber.create({
        data: {
          fullName: b.fullName,
          phone: b.phone,
          image: b.image,
          experience: b.experience,
          description: b.description,
          isActive: true,
        },
      });

      // Weekly schedule: 09:00 - 22:00 daily (provisional schedule)
      for (let day = 0; day <= 6; day++) {
        await prisma.barberSchedule.create({
          data: {
            barberId: barber.id,
            dayOfWeek: day,
            startTime: '09:00',
            endTime: '22:00',
            breakStart: '13:00',
            breakEnd: '14:00',
            isWorking: true,
          },
        });
      }
      console.log(`Craft barber added: ${barber.fullName}`);
    } else {
      await prisma.barber.update({
        where: { id: barber.id },
        data: {
          phone: b.phone,
          image: b.image,
          experience: b.experience,
          description: b.description,
          isActive: true,
        },
      });
      console.log(`Craft barber updated: ${barber.fullName}`);
    }
  }

  // 4. Deactivate old unrelated sample services
  await prisma.service.updateMany({
    where: {
      name: {
        in: [
          'Klassik Soch Turmagi',
          'Soqol Trim va Dizayn',
          'Qirollik Soqol Olishi (Royal Shave)',
          'Premium Kompleks (Soch + Soqol)',
          'VIP Noble Blade Royal Paket',
          'Bolalar Soch Turmagi (Junior Cut)',
          'Soch Kulrangini Kamuflyaj Qilish',
          'Qora Niqob & Yuz SPA Tozalash',
        ],
      },
    },
    data: { isActive: false },
  });

  // Seed verified Craft Barbershop services from Yandex Maps
  const servicesData = [
    {
      name: 'Erkaklar soch turmagi',
      description: 'Kattalar uchun soch turmagi: klassik, fade va zamonaviy turmaklar.',
      image: '/images/craft/craft-9.jpg',
      price: 200000,
      duration: 45,
      category: 'Soch',
    },
    {
      name: 'Bolalar soch turmagi (12 yoshgacha)',
      description: '12 yoshgacha bo‘lgan bolalar uchun ehtiyotkor va zamonaviy soch turmagi.',
      image: '/images/craft/craft-2.jpg',
      price: 100000,
      duration: 45,
      category: 'Soch',
    },
    {
      name: "Ota va o'g'il soch turmagi",
      description: "Ota va o'g'il uchun birgalikda professional soch turmagi xizmati.",
      image: '/images/craft/craft-1.jpg',
      price: 300000,
      duration: 45,
      category: 'Kompleks',
    },
    {
      name: 'Soqol olish va shakllantirish',
      description: 'Soqolni olish, chiziqlarni tekislash va shaklga keltirish.',
      image: '/images/craft/craft-5.jpg',
      price: 100000,
      duration: 45,
      category: 'Soqol',
    },
  ];

  for (const s of servicesData) {
    const existing = await prisma.service.findFirst({
      where: { name: s.name },
    });
    if (!existing) {
      await prisma.service.create({
        data: { ...s, isActive: true },
      });
      console.log(`Craft service added: ${s.name}`);
    } else {
      await prisma.service.update({
        where: { id: existing.id },
        data: {
          image: s.image,
          description: s.description,
          price: s.price,
          category: s.category,
          isActive: true,
        },
      });
      console.log(`Craft service updated: ${s.name}`);
    }
  }

  console.log('Craft Barbershop database seeded successfully!');
}

main()
  .catch((e) => {
    console.error('Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
