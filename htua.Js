/**
 * كائن البيانات - يحتوي على محتوى كل صفحة
 * يسهل هذا الهيكل إضافة صفحات جديدة مستقبلاً
 */
const pages = {
    home: `
    <div class="fade-in" style="background-color: #fffaf0;"> <!-- تم تغيير الخلفية العامة للون الكريمي الفاتح بدلاً من الأسود -->
        
        <!-- قسم الترحيب الرئيسي: خلفية سينمائية فاتحة -->
        <!-- ملاحظة: لتغيير الصورة الخلفية، استبدل الرابط داخل url() برابط صورتك الخاصة -->
        <div class="hero" style="background: linear-gradient(rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.7)), url('https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&w=1920&q=80'); background-attachment: fixed; background-position: center; background-size: cover; height: 100vh; display: flex; align-items: center; justify-content: center; position: relative; overflow: hidden;">
            <div style="padding: 60px; text-align: center; max-width: 1200px; z-index: 2;">
                <div style="display: flex; align-items: center; justify-content: center; gap: 15px; margin-bottom: 20px;">
                    <div style="height: 2px; width: 50px; background: #c5a059;"></div>
                    <span style="color: #b8860b; font-weight: 700; letter-spacing: 10px; text-transform: uppercase; font-size: 1.2rem;">أرض الأساطير الحية</span>
                    <div style="height: 2px; width: 50px; background: #c5a059;"></div>
                </div>
                <h1 style="font-size: clamp(4rem, 15vw, 8rem); font-family: 'Amiri', serif; text-shadow: 0 5px 20px rgba(0,0,0,0.1); color: #4a3728; line-height: 0.9; margin-bottom: 30px;">مصر.. فجر الحضارة</h1>
                <p style="font-size: 2.2rem; color: #5d4037; line-height: 1.6; font-family: 'Cairo', sans-serif; font-weight: 300; max-width: 950px; margin: 0 auto;">
                    هنا حيث تعانق الشمس رمال الذهب، وتنساب أسرار السنين مع مياه النيل الخالدة. انطلق في رحلة يتوقف عندها الزمن وتتحدث فيها الأحجار.
                </p>
                <div style="margin-top: 60px; display: flex; gap: 30px; justify-content: center; flex-wrap: wrap;">
                    <button onclick="router.navigate('attractions')" style="padding: 25px 70px; background: linear-gradient(135deg, #d4af37, #b8860b); border: none; color: #fff; font-weight: 900; cursor: pointer; font-size: 1.4rem; border-radius: 5px; box-shadow: 0 15px 35px rgba(212, 175, 55, 0.3); transition: 0.5s;">ابدأ الطقوس الملكية</button>
                    <button style="padding: 25px 70px; background: rgba(255,255,255,0.8); backdrop-filter: blur(10px); border: 2px solid #d4af37; color: #b8860b; font-weight: 700; cursor: pointer; font-size: 1.4rem; border-radius: 5px; transition: 0.5s;">اكتشف الأسرار</button>
                </div>
            </div>
        </div>

        <!-- شريط الرموز الذهبية المتحرك (خلفية بيضاء بدلاً من الأسود) -->
        <div style="background: #ffffff; color: #b8860b; padding: 35px 0; overflow: hidden; white-space: nowrap; border-top: 1px solid #eee; border-bottom: 1px solid #eee; position: relative; z-index: 10;">
            <div style="display: inline-block; animation: marquee 50s linear infinite; font-weight: 400; font-size: 2.2rem; font-family: 'Amiri', serif;">
                𓋹 مفتاح الحياة يفتح أبواب الخلود • 𓁹 عين حورس تحرس خطاك • 𓆃 الروح تحلق في سماء النجوم • 𓏇 الحب هو السر وراء العظمة • 𓋹 الحياة تتدفق في عروق النيل • 𓁹 الحكمة تسكن في صمت المعابد • 𓆃 
            </div>
        </div>

        <!-- معرض الصور الفاخر: ألوان فاتحة وخلفية مرخامية -->
        <section style="padding: 150px 5%; background: #fff; color: #333;">
            <div style="text-align: center; max-width: 1000px; margin: 0 auto 120px;">
                <h2 style="font-size: 4.5rem; font-family: 'Amiri', serif; color: #b8860b; margin-bottom: 30px;">عجائب لا يمحوها النسيان</h2>
                <p style="color: #888; font-size: 1.5rem; line-height: 1.8; font-style: italic;">"الخوف من الزمن، والزمن يخشى الأهرامات."</p>
                <div style="width: 150px; height: 3px; background: linear-gradient(to right, transparent, #d4af37, transparent); margin: 40px auto;"></div>
            </div>
            
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(500px, 1fr)); gap: 60px;">
                <!-- بطاقة الأهرامات -->
                <div class="card" style="position: relative; height: 700px; border: none; overflow: hidden; background: #f9f9f9; box-shadow: 0 10px 30px rgba(0,0,0,0.05);">
                    <!-- مكان صورة الأهرامات: غير الرابط في src أدناه -->
                    <img src="https://images.unsplash.com/photo-1539768942823-dd9548463ad3?auto=format&fit=crop&w=1200&q=80" style="width: 100%; height: 100%; object-fit: cover; transition: 1.5s;">
                    <div style="position: absolute; inset: 0; background: linear-gradient(transparent, rgba(255,255,255,0.95)); padding: 60px; display: flex; flex-direction: column; justify-content: flex-end;">
                        <span style="color: #b8860b; font-size: 1.2rem; letter-spacing: 5px; margin-bottom: 15px;">𓉴 هضبة الجيزة</span>
                        <h3 style="font-size: 3rem; font-family: 'Amiri', serif; margin-bottom: 25px; color: #4a3728;">صمود الأبدية</h3>
                        <p style="font-size: 1.2rem; line-height: 1.8; color: #666; max-width: 500px;">أهرامات الجيزة.. بوابات إلى النجوم، بناها الإنسان لتتحدى قوانين الطبيعة وتبقى شاهدة على ذروة العقل البشري.</p>
                        <button style="margin-top: 35px; align-self: start; background: #b8860b; border: none; color: #fff; padding: 15px 40px; cursor: pointer; transition: 0.3s; font-weight: 700;">استكشف باطن الأرض</button>
                    </div>
                </div>

                <!-- بطاقة أبو سمبل -->
                <div class="card" style="position: relative; height: 700px; border: none; overflow: hidden; background: #f9f9f9; box-shadow: 0 10px 30px rgba(0,0,0,0.05);">
                    <!-- مكان صورة أبو سمبل: غير الرابط في src أدناه -->
                    <img src="https://images.unsplash.com/photo-1506929197484-41961e68d021?auto=format&fit=crop&w=1200&q=80" style="width: 100%; height: 100%; object-fit: cover; transition: 1.5s;">
                    <div style="position: absolute; inset: 0; background: linear-gradient(transparent, rgba(255,255,255,0.95)); padding: 60px; display: flex; flex-direction: column; justify-content: flex-end;">
                        <span style="color: #b8860b; font-size: 1.2rem; letter-spacing: 5px; margin-bottom: 15px;">𓁟 أسوان العظيمة</span>
                        <h3 style="font-size: 3rem; font-family: 'Amiri', serif; margin-bottom: 25px; color: #4a3728;">معبد الشمس</h3>
                        <p style="font-size: 1.2rem; line-height: 1.8; color: #666; max-width: 500px;">أبو سمبل.. حيث تتسلل أشعة الشمس بدقة متناهية لتقبل وجه الملك في موعد لا يخلفه القدر مرتين كل عام.</p>
                        <button style="margin-top: 35px; align-self: start; background: #b8860b; border: none; color: #fff; padding: 15px 40px; cursor: pointer; transition: 0.3s; font-weight: 700;">شاهد المعجزة</button>
                    </div>
                </div>
            </div>
        </section>

        <!-- قسم الروح التاريخية: ألوان هادئة وراقية -->
        <div style="background: linear-gradient(rgba(255,255,255,0.8), rgba(255,255,255,0.8)), url('https://images.unsplash.com/photo-1544923246-77307dd654ca?auto=format&fit=crop&w=1920&q=80') center/cover; background-attachment: fixed; padding: 180px 10%; color: #333; position: relative;">
            <div style="max-width: 850px; background: rgba(255,255,255,0.9); backdrop-filter: blur(20px); padding: 80px; border-left: 10px solid #d4af37; box-shadow: 0 20px 50px rgba(0,0,0,0.05);">
                <div style="position: absolute; top: 20px; right: 20px; font-size: 6rem; opacity: 0.05; color: #b8860b;">𓂀</div>
                <h2 style="font-size: 4rem; font-family: 'Amiri', serif; margin-bottom: 40px; color: #b8860b;">لماذا مصر هي مهد الروح؟</h2>
                <div style="display: grid; gap: 40px;">
                    <div style="display: flex; gap: 25px; align-items: flex-start;">
                        <div style="font-size: 3rem; color: #b8860b;">𓋹</div>
                        <div>
                            <h4 style="font-size: 1.8rem; margin-bottom: 12px; color: #4a3728;">إرث الحكمة</h4>
                            <p style="font-size: 1.25rem; color: #666; line-height: 1.6;">نحن لا نعرض لك آثاراً، بل نكشف لك عن الحكمة التي صاغت ضمير البشرية ونقشت مبادئ الحق والعدالة.</p>
                        </div>
                    </div>
                    <div style="display: flex; gap: 25px; align-items: flex-start;">
                        <div style="font-size: 3rem; color: #b8860b;">𓏇</div>
                        <div>
                            <h4 style="font-size: 1.8rem; margin-bottom: 12px; color: #4a3728;">كرم الضيافة الملكي</h4>
                            <p style="font-size: 1.25rem; color: #666; line-height: 1.6;">استشعر دفق الحياة في قلب القاهرة، وتذوق أصالة الضيافة في واحات النخيل وبين ضفتي النيل الساحر.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- القسم الختامي: ألوان ذهبية فاتحة -->
        <div style="padding: 220px 5%; text-align: center; background: #fffaf0; position: relative; overflow: hidden;">
            <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); font-size: 40rem; opacity: 0.02; color: #b8860b; pointer-events: none;">𓉴</div>
            
            <div style="position: relative; z-index: 5;">
                <h2 style="font-size: 5rem; font-family: 'Amiri', serif; color: #4a3728; margin-bottom: 40px;">سجل حضورك في تاريخ العالم</h2>
                <p style="font-size: 2rem; color: #b8860b; letter-spacing: 6px; margin-bottom: 60px; text-transform: uppercase;">مصر تناديك.. لتكون جزءاً من قصتها</p>
                <button onclick="router.navigate('booking')" style="padding: 30px 100px; background: linear-gradient(135deg, #d4af37, #b8860b); border: none; color: #fff; font-weight: 900; font-size: 1.8rem; cursor: pointer; border-radius: 4px; transition: 0.6s; box-shadow: 0 10px 40px rgba(212, 175, 55, 0.4);">احجز رحلتك الآن</button>
            </div>
        </div>
    </div>
`,



























    // بيانات المعالم التفصيلية
    attractionsData: {
        'مكتبة الإسكندرية': {
            title: 'مكتبة الإسكندرية 📚',
            desc: 'إعادة إحياء لأعظم مكتبات العالم القديم، تضم ملايين الكتب ومتاحف متخصصة وقبة سماوية.',
            activities: ['زيارة متحف المخطوطات', 'مشاهدة عرض القبة السماوية', 'جولة في معرض الفنون'],
            img: 'https://images.unsplash.com/photo-1599387737837-7756f8f7f329?auto=format&fit=crop&w=1200&q=80'
        },
        'دير سانت كاترين': {
            title: 'دير سانت كاترين ⛪',
            desc: 'موقع تراث عالمي يضم شجرة العليقة المقدسة ومجموعة نادرة من الأيقونات البيزنطية.',
            activities: ['صعود جبل موسى فجراً', 'زيارة كنيسة التجلي', 'مشاهدة مكتبة الدير الأثرية'],
            img: 'https://images.unsplash.com/photo-1543160732-243301037596?auto=format&fit=crop&w=1200&q=80'
        },
        'واحة سيوة': {
            title: 'واحة سيوة 🌴',
            desc: 'أرض النخيل والزيتون، تشتهر ببحيرات الملح وعين كليوباترا وقلعة شالي الطينية.',
            activities: ['السباحة في بحيرات الملح', 'مشاهدة الغروب من جزيرة فطناس', 'سفاري بحر الرمال الأعظم'],
            img: 'https://images.unsplash.com/photo-1540321288869-7c4f42dfb700?auto=format&fit=crop&w=1200&q=80'
        },
        'شارع المعز': {
            title: 'شارع المعز لدين الله 🕌',
            desc: 'قلب القاهرة التاريخي، يضم مجموعة من أروع العمائر الإسلامية من العصر الفاطمي والمملوكي.',
            activities: ['جولة في مجمع قلاوون', 'شراء التحف من خان الخليلي', 'حضور حفل تنورة في وكالة الغوري'],
            img: 'https://images.unsplash.com/photo-1553913861-c0fddf2619ee?auto=format&fit=crop&w=1200&q=80'
        },
        'معبد فيلة': {
            title: 'معبد فيلة 🏺',
            desc: 'جوهرة النيل المخصصة للإلهة إيزيس، تم نقله بالكامل لإنقاذه من الغرق بعد بناء السد العالي.',
            activities: ['عرض الصوت والضوء ليلاً', 'جولة بالقارب في النيل', 'تصوير النقوش البطلمية الفريدة'],
            img: 'https://images.unsplash.com/photo-1506190503911-eb67652e519b?auto=format&fit=crop&w=1200&q=80'
        },
        'محمية رأس محمد': {
            title: 'محمية رأس محمد 🐠',
            desc: 'أول محمية طبيعية في مصر، تقع في نقطة التقاء خليج السويس وخليج العقبة.',
            activities: ['الغوص في منطقة الشعاب المرجانية', 'زيارة البحيرة المسحورة', 'مشاهدة أشجار المانجروف'],
            img: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80'
        }
    },

    attractions: `
        <style>
            .explore-btn {
                width: 100%; 
                padding: 15px; 
                background: #fffaf0; 
                border: 1px solid #d4af37; 
                color: #b8860b; 
                font-weight: bold; 
                border-radius: 10px; 
                cursor: pointer; 
                transition: 0.3s;
                font-family: 'Amiri', serif;
            }
            .explore-btn:hover {
                background: #b8860b;
                color: white;
                box-shadow: 0 5px 15px rgba(184, 134, 11, 0.3);
            }
            #detailModal {
                display: none;
                position: fixed;
                top: 0; left: 0; width: 100%; height: 100%;
                background: rgba(255, 255, 255, 0.98);
                z-index: 9999;
                overflow-y: auto;
                padding: 40px 5%;
                animation: modalFade 0.4s ease-out;
            }
            @keyframes modalFade { 
                from { opacity: 0; transform: scale(0.95); } 
                to { opacity: 1; transform: scale(1); } 
            }
            .modal-close-btn {
                position: fixed;
                top: 20px;
                left: 20px;
                background: #b8860b;
                color: white;
                border: none;
                width: 50px;
                height: 50px;
                border-radius: 50%;
                font-size: 24px;
                cursor: pointer;
                box-shadow: 0 5px 15px rgba(0,0,0,0.2);
                z-index: 10001;
            }
        </style>

        <div class="fade-in" style="background: #fffaf0; padding: 60px 5%;">
            <div style="text-align: center; margin-bottom: 60px;">
                <h2 style="font-family: 'Amiri', serif; font-size: 3.5rem; color: #b8860b; margin-bottom: 15px;">📍 رحلة عبر أقاليم مصر</h2>
                <p style="font-size: 1.2rem; color: #5d4037; max-width: 900px; margin: 0 auto; line-height: 1.8;">
                    اضغط على "استكشف أكثر" لتغوص في أسرار كل وجهة سياحية وتخطط لرحلتك القادمة.
                </p>
                <div style="width: 80px; height: 2px; background: #d4af37; margin: 25px auto;"></div>
            </div>

            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 30px;">
                ${Object.keys({
                    'مكتبة الإسكندرية': {}, 'دير سانت كاترين': {}, 'واحة سيوة': {}, 'شارع المعز': {}, 'معبد فيلة': {}, 'محمية رأس محمد': {}
                }).map(name => `
                    <div class="card" style="background: white; border-radius: 15px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.05); border: 1px solid #f0e6d2;">
                        <div style="height: 250px; overflow: hidden;">
                            <img src="https://via.placeholder.com/400x250" class="img-placeholder" data-name="${name}" style="width:100%; height:100%; object-fit:cover;" alt="${name}">
                        </div>
                        <div style="padding: 25px;">
                            <h3 style="font-family: 'Amiri'; font-size: 1.8rem; color: #4a3728; margin-bottom: 10px;">${name}</h3>
                            <button class="explore-btn" onclick="openDetails('${name}')">استكشف أكثر ✨</button>
                        </div>
                    </div>
                `).join('')}
            </div>

            <div id="detailModal">
                <button class="modal-close-btn" onclick="closeDetails()">✕</button>
                <div id="modalContent" style="max-width: 1000px; margin: 0 auto;"></div>
            </div>
        </div>

        <script>
            // يتم الوصول للبيانات من كائن الصفحات الرئيسي
            function openDetails(name) {
                var data = pages.attractionsData[name];
                var modal = document.getElementById('detailModal');
                var content = document.getElementById('modalContent');
                
                var activitiesHtml = data.activities.map(function(act) {
                    return '<li style="margin-bottom: 12px; color: #5d4037; font-size: 1.2rem; display: flex; align-items: center; gap: 10px;">' +
                           '<span style="color: #d4af37;">✦</span> ' + act + '</li>';
                }).join('');

                content.innerHTML = 
                    '<div style="text-align: center;">' +
                        '<div style="position: relative; border-radius: 25px; overflow: hidden; box-shadow: 0 20px 50px rgba(0,0,0,0.15); height: 450px;">' +
                            '<img src="' + data.img + '" style="width: 100%; height: 100%; object-fit: cover;">' +
                        '</div>' +
                        '<h1 style="font-family: \\'Amiri\\'; font-size: 3.5rem; color: #b8860b; margin-top: 40px; margin-bottom: 20px;">' + data.title + '</h1>' +
                        '<div style="width: 60px; height: 3px; background: #d4af37; margin: 0 auto 30px;"></div>' +
                        '<p style="font-size: 1.4rem; color: #6d4c41; line-height: 1.8; max-width: 800px; margin: 0 auto 50px;">' + data.desc + '</p>' +
                        '<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 30px; text-align: right;">' +
                            '<div style="background: white; padding: 35px; border-radius: 20px; border: 1px solid #d4af37;">' +
                                '<h3 style="color: #b8860b; font-family: \\'Amiri\\'; font-size: 2rem; margin-bottom: 25px;">🎭 أنشطة مقترحة</h3>' +
                                '<ul style="list-style: none; padding: 0;">' + activitiesHtml + '</ul>' +
                            '</div>' +
                            '<div style="background: white; padding: 35px; border-radius: 20px; border: 1px solid #d4af37; display: flex; flex-direction: column; justify-content: center; align-items: center;">' +
                                '<div style="font-size: 3rem; margin-bottom: 10px;">📅</div>' +
                                '<h3 style="color: #b8860b; font-family: \\'Amiri\\'; font-size: 1.8rem;">أفضل وقت للزيارة</h3>' +
                                '<p style="font-size: 1.3rem; color: #5d4037; margin-top: 10px; font-weight: bold;">من أكتوبر إلى أبريل</p>' +
                                '<button style="margin-top: 30px; background: #b8860b; color: white; border: none; padding: 15px 40px; border-radius: 12px; cursor: pointer;" onclick="closeDetails(); router.navigate(\\'booking\\')">احجز رحلتك الآن</button>' +
                            '</div>' +
                        '</div>' +
                    '</div>';
                
                modal.style.display = 'block';
                document.body.style.overflow = 'hidden';
            }

            function closeDetails() {
                document.getElementById('detailModal').style.display = 'none';
                document.body.style.overflow = 'auto';
            }

            // تحديث الصور الأصلية عند التحميل
            document.querySelectorAll('.img-placeholder').forEach(img => {
                const name = img.getAttribute('data-name');
                if(pages.attractionsData[name]) img.src = pages.attractionsData[name].img;
            });
        </script>
    `,






















culture: `
    <div class="fade-in" style="padding: 100px 8%;">
        <!-- عنوان القسم بتنسيق ملكي -->
        <div style="text-align: center; margin-bottom: 60px;">
            <h2 style="font-family: 'Amiri', serif; font-size: clamp(2.5rem, 6vw, 4rem); color: var(--secondary); margin-bottom: 20px;">𓁹 أسرار اللغة المصرية القديمة</h2>
            <div style="width: 100px; height: 3px; background: var(--primary); margin: 0 auto 30px;"></div>
            <p style="font-size: 1.3rem; color: #64748b; max-width: 800px; margin: 0 auto; line-height: 1.8;">
                استكشف لغة "المدو نتر" أو كلمات الآلهة، حيث يحمل كل رمز طاقة وروحاً خلدت حضارة دامت لآلاف السنين.
            </p>
        </div>

        <!-- شبكة الرموز المطورة -->
        <div class="grid-layout" style="padding: 0; gap: 40px;">
            
            <!-- عنخ -->
            <div class="culture-card">
                <span class="hiero-symbol">𓋹</span>
                <hr>
                <h3 style="font-size: 1.8rem; margin-bottom: 10px; font-family: 'Amiri', serif;">عنخ (Ankh)</h3>
                <p style="color: var(--primary); font-weight: bold; margin-bottom: 15px; letter-spacing: 1px;">مفتاح الحياة</p>
                <p style="font-size: 0.95rem; line-height: 1.7; color: #64748b;">الرمز الأكثر شهرة، يمثل الحياة الأبدية واتحاد العناصر الكونية، كان يمنحه الآلهة للملوك لضمان الخلود.</p>
            </div>

            <!-- مير -->
            <div class="culture-card">
                <span class="hiero-symbol">𓏇</span>
                <hr>
                <h3 style="font-size: 1.8rem; margin-bottom: 10px; font-family: 'Amiri', serif;">مير (Mer)</h3>
                <p style="color: var(--primary); font-weight: bold; margin-bottom: 15px; letter-spacing: 1px;">قوة الحب</p>
                <p style="font-size: 0.95rem; line-height: 1.7; color: #64748b;">يرمز إلى الحب والارتباط بالأرض، ويظهر في النقوش ليعبر عن المودة العميقة بين البشر والآلهة.</p>
            </div>

            <!-- نفر -->
            <div class="culture-card">
                <span class="hiero-symbol">𓄤</span>
                <hr>
                <h3 style="font-size: 1.8rem; margin-bottom: 10px; font-family: 'Amiri', serif;">نفر (Nefer)</h3>
                <p style="color: var(--primary); font-weight: bold; margin-bottom: 15px; letter-spacing: 1px;">الجمال والكمال</p>
                <p style="font-size: 0.95rem; line-height: 1.7; color: #64748b;">يدمج بين رمز القلب والقصبة الهوائية، مشيراً إلى أن الجمال الحقيقي هو تناغم الروح والجسد.</p>
            </div>

            <!-- واجيت -->
            <div class="culture-card">
                <span class="hiero-symbol">𓁹</span>
                <hr>
                <h3 style="font-size: 1.8rem; margin-bottom: 10px; font-family: 'Amiri', serif;">واجيت (Wedjat)</h3>
                <p style="color: var(--primary); font-weight: bold; margin-bottom: 15px; letter-spacing: 1px;">عين حورس</p>
                <p style="font-size: 0.95rem; line-height: 1.7; color: #64748b;">تميمة الحماية الكبرى؛ ترمز إلى الشفاء، القوة الملكية، والنور الذي يبدد الظلام والشرور.</p>
            </div>

            <!-- خيبر -->
            <div class="culture-card">
                <span class="hiero-symbol">𓆣</span>
                <hr>
                <h3 style="font-size: 1.8rem; margin-bottom: 10px; font-family: 'Amiri', serif;">خيبـر (Kheper)</h3>
                <p style="color: var(--primary); font-weight: bold; margin-bottom: 15px; letter-spacing: 1px;">التحول والبعث</p>
                <p style="font-size: 0.95rem; line-height: 1.7; color: #64748b;">يرمز إلى الجعران الذي يجدد نفسه، معبراً عن دورة الشمس اليومية والولادة الجديدة للنفس.</p>
            </div>

            <!-- جد -->
            <div class="culture-card">
                <span class="hiero-symbol">𓊽</span>
                <hr>
                <h3 style="font-size: 1.8rem; margin-bottom: 10px; font-family: 'Amiri', serif;">جـد (Djed)</h3>
                <p style="color: var(--primary); font-weight: bold; margin-bottom: 15px; letter-spacing: 1px;">الاستقرار والقوة</p>
                <p style="font-size: 0.95rem; line-height: 1.7; color: #64748b;">يمثل العمود الفقري للإله أوزيريس، وهو رمز الثبات الذي لا يتزعزع في وجه الزمن.</p>
            </div>
        </div>

        <!-- قسم المعلومات الإضافية (حقائق مذهلة) -->
        <div style="margin-top: 80px; background: var(--secondary); border-radius: 30px; padding: 50px; color: white; position: relative; overflow: hidden; box-shadow: 0 20px 50px rgba(0,0,0,0.2);">
            <div style="position: absolute; top: -20px; right: -20px; font-size: 15rem; opacity: 0.05; color: white;">𓋹</div>
            <div style="position: relative; z-index: 1;">
                <h3 style="font-family: 'Amiri', serif; font-size: 2.2rem; color: var(--primary); margin-bottom: 20px;">هل تعلم؟</h3>
                <p style="font-size: 1.1rem; line-height: 1.8; color: #cbd5e1; max-width: 900px;">
                    أن الكتابة الهيروغليفية كانت تستخدم لأكثر من 3500 عام، وتضم أكثر من 700 رمز مختلف! لم تكن مجرد أبجدية، بل كانت فناً مقدساً يجمع بين الصور والأصوات والمعاني الروحية. فك رموزها "شامبليون" عام 1822 ليفتح لنا نافذة سحرية على أعظم حضارات الأرض.
                </p>
            </div>
        </div>
    </div>
`,

home: `
    <div class="home-container" style="background-color: #fffaf0; overflow-x: hidden;">
        <style>
            /* تعريف الحركات المفقودة */
            @keyframes marquee {
                0% { transform: translateX(100%); }
                100% { transform: translateX(-100%); }
            }
            @keyframes float {
                0% { transform: translateY(0px) rotate(0deg); }
                50% { transform: translateY(-20px) rotate(2deg); }
                100% { transform: translateY(0px) rotate(0deg); }
            }
            @keyframes pulse-gold {
                0% { box-shadow: 0 0 0 0 rgba(212, 175, 55, 0.4); }
                70% { box-shadow: 0 0 0 20px rgba(212, 175, 55, 0); }
                100% { box-shadow: 0 0 0 0 rgba(212, 175, 55, 0); }
            }
            .animate-float { animation: float 6s ease-in-out infinite; }
            .gold-btn:hover { 
                transform: translateY(-5px) scale(1.05); 
                filter: brightness(1.1);
                box-shadow: 0 20px 40px rgba(184, 134, 11, 0.3) !important;
            }
            .stat-card:hover { transform: translateY(-10px); background: #ffffff !important; }
        </style>

        <!-- قسم الترحيب الرئيسي السينمائي -->
        <div class="hero" style="background: linear-gradient(rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.6)), url('https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&w=1920&q=80'); background-attachment: fixed; background-position: center; background-size: cover; height: 100vh; display: flex; align-items: center; justify-content: center; position: relative;">
            <div style="padding: 60px; text-align: center; max-width: 1200px; z-index: 2;" class="fade-in">
                <div style="display: flex; align-items: center; justify-content: center; gap: 20px; margin-bottom: 30px;">
                    <div style="height: 2px; width: 80px; background: #c5a059;"></div>
                    <span style="color: #b8860b; font-weight: 700; letter-spacing: 15px; text-transform: uppercase; font-size: 1.4rem;">أرض الأساطير الحية</span>
                    <div style="height: 2px; width: 80px; background: #c5a059;"></div>
                </div>
                <h1 style="font-size: clamp(3.5rem, 12vw, 8rem); font-family: 'Amiri', serif; text-shadow: 0 10px 30px rgba(184, 134, 11, 0.2); color: #4a3728; line-height: 1; margin-bottom: 40px;" class="animate-float">مصر.. فجر الحضارة</h1>
                <p style="font-size: clamp(1.4rem, 3vw, 2.4rem); color: #5d4037; line-height: 1.6; font-family: 'Cairo', sans-serif; font-weight: 300; max-width: 1000px; margin: 0 auto; opacity: 0.9;">
                    هنا حيث تعانق الشمس رمال الذهب، وتنساب أسرار السنين مع مياه النيل الخالدة. انطلق في رحلة يتوقف عندها الزمن وتتحدث فيها الأحجار بلسان الملوك.
                </p>
                <div style="margin-top: 60px; display: flex; gap: 30px; justify-content: center; flex-wrap: wrap;">
                    <button class="gold-btn" onclick="router.navigate('attractions')" style="padding: 25px 80px; background: linear-gradient(135deg, #d4af37, #b8860b); border: none; color: #fff; font-weight: 900; cursor: pointer; font-size: 1.6rem; border-radius: 50px; transition: 0.5s; animation: pulse-gold 2s infinite;">ابدأ الطقوس الملكية</button>
                    <button class="gold-btn" onclick="router.navigate('culture')" style="padding: 25px 80px; background: rgba(255,255,255,0.9); backdrop-filter: blur(10px); border: 2px solid #d4af37; color: #b8860b; font-weight: 700; cursor: pointer; font-size: 1.6rem; border-radius: 50px; transition: 0.5s;">اكتشف الأسرار</button>
                </div>
            </div>
            <!-- أيقونة التمرير للأسفل -->
            <div style="position: absolute; bottom: 40px; left: 50%; transform: translateX(-50%); font-size: 3rem; color: #b8860b; opacity: 0.6;" class="animate-float">𓃠</div>
        </div>

        <!-- شريط الرموز الذهبية اللانهائي -->
        <div style="background: #ffffff; color: #b8860b; padding: 40px 0; overflow: hidden; border-top: 1px solid #f1e4c1; border-bottom: 1px solid #f1e4c1; position: relative; z-index: 10;">
            <div style="display: flex; animation: marquee 40s linear infinite; gap: 80px; width: fit-content; font-size: 2.2rem; font-family: 'Amiri', serif; white-space: nowrap;">
                <span>𓋹 مفتاح الحياة يفتح أبواب الخلود</span>
                <span>𓁹 عين حورس تحرس خطاك</span>
                <span>𓆃 الروح تحلق في سماء النجوم</span>
                <span>𓏇 الحب هو السر وراء العظمة</span>
                <span>𓋹 النيل شريان الحياة الأبدي</span>
                <span>𓁹 الحكمة تسكن في صمت المعابد</span>
                <!-- تكرار للمظهر اللانهائي -->
                <span>𓋹 مفتاح الحياة يفتح أبواب الخلود</span>
                <span>𓁹 عين حورس تحرس خطاك</span>
            </div>
        </div>

        <!-- قسم الإحصائيات والأرقام المذهلة -->
        <section style="padding: 100px 5%; background: #fffaf0;">
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 40px;">
                <div class="stat-card" style="padding: 50px; text-align: center; background: #fff; border-radius: 20px; border: 1px solid #f1e4c1; transition: 0.4s;">
                    <div style="font-size: 4rem; color: #d4af37; margin-bottom: 20px;">٧٠٠٠</div>
                    <h4 style="font-size: 1.5rem; color: #4a3728; font-family: 'Amiri', serif;">عام من الحضارة</h4>
                </div>
                <div class="stat-card" style="padding: 50px; text-align: center; background: #fff; border-radius: 20px; border: 1px solid #f1e4c1; transition: 0.4s;">
                    <div style="font-size: 4rem; color: #d4af37; margin-bottom: 20px;">١٣٨</div>
                    <h4 style="font-size: 1.5rem; color: #4a3728; font-family: 'Amiri', serif;">هرم مكتشف</h4>
                </div>
                <div class="stat-card" style="padding: 50px; text-align: center; background: #fff; border-radius: 20px; border: 1px solid #f1e4c1; transition: 0.4s;">
                    <div style="font-size: 4rem; color: #d4af37; margin-bottom: 20px;">١/٣</div>
                    <h4 style="font-size: 1.5rem; color: #4a3728; font-family: 'Amiri', serif;">آثار العالم في الأقصر</h4>
                </div>
                <div class="stat-card" style="padding: 50px; text-align: center; background: #fff; border-radius: 20px; border: 1px solid #f1e4c1; transition: 0.4s;">
                    <div style="font-size: 4rem; color: #d4af37; margin-bottom: 20px;">∞</div>
                    <h4 style="font-size: 1.5rem; color: #4a3728; font-family: 'Amiri', serif;">أسرار لم تُحكى بعد</h4>
                </div>
            </div>
        </section>

        <!-- معرض الصور المطور مع تأثيرات Hover -->
        <section style="padding: 120px 8%; background: #fff; color: #333;">
            <div style="text-align: center; max-width: 1000px; margin: 0 auto 100px;">
                <h2 style="font-size: clamp(3rem, 6vw, 5rem); font-family: 'Amiri', serif; color: #b8860b; margin-bottom: 30px;">عجائب لا يمحوها النسيان</h2>
                <p style="color: #8b7355; font-size: 1.8rem; line-height: 1.8; font-style: italic;">"الخوف من الزمن، والزمن يخشى الأهرامات."</p>
                <div style="width: 200px; height: 3px; background: linear-gradient(to right, transparent, #d4af37, transparent); margin: 40px auto;"></div>
            </div>
            
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(500px, 1fr)); gap: 80px;">
                <!-- بطاقة الأهرامات -->
                <div class="card-wrapper" style="position: relative; height: 800px; border-radius: 30px; overflow: hidden; box-shadow: 0 30px 60px rgba(0,0,0,0.08);">
                    <img src="https://images.unsplash.com/photo-1539768942823-dd9548463ad3?auto=format&fit=crop&w=1200&q=80" style="width: 100%; height: 100%; object-fit: cover; transition: 1.5s ease-out;">
                    <div style="position: absolute; inset: 0; background: linear-gradient(to top, rgba(255,255,255,1) 5%, rgba(255,255,255,0.8) 30%, transparent 70%); padding: 60px; display: flex; flex-direction: column; justify-content: flex-end;">
                        <span style="color: #b8860b; font-size: 1.4rem; letter-spacing: 8px; margin-bottom: 15px; font-weight: bold;">𓉴 هضبة الجيزة</span>
                        <h3 style="font-size: 3.5rem; font-family: 'Amiri', serif; margin-bottom: 25px; color: #4a3728;">صمود الأبدية</h3>
                        <p style="font-size: 1.3rem; line-height: 1.8; color: #666; max-width: 550px;">أهرامات الجيزة.. بوابات إلى النجوم، بناها الإنسان لتتحدى قوانين الطبيعة وتبقى شاهدة على ذروة العقل البشري.</p>
                        <button style="margin-top: 35px; align-self: start; background: #b8860b; border: none; color: #fff; padding: 20px 50px; cursor: pointer; transition: 0.3s; font-weight: 700; border-radius: 10px;">استكشف باطن الأرض</button>
                    </div>
                </div>

                <!-- بطاقة أبو سمبل -->
                <div class="card-wrapper" style="position: relative; height: 800px; border-radius: 30px; overflow: hidden; box-shadow: 0 30px 60px rgba(0,0,0,0.08);">
                    <img src="https://images.unsplash.com/photo-1506929197484-41961e68d021?auto=format&fit=crop&w=1200&q=80" style="width: 100%; height: 100%; object-fit: cover; transition: 1.5s ease-out;">
                    <div style="position: absolute; inset: 0; background: linear-gradient(to top, rgba(255,255,255,1) 5%, rgba(255,255,255,0.8) 30%, transparent 70%); padding: 60px; display: flex; flex-direction: column; justify-content: flex-end;">
                        <span style="color: #b8860b; font-size: 1.4rem; letter-spacing: 8px; margin-bottom: 15px; font-weight: bold;">𓁟 أسوان العظيمة</span>
                        <h3 style="font-size: 3.5rem; font-family: 'Amiri', serif; margin-bottom: 25px; color: #4a3728;">معبد الشمس</h3>
                        <p style="font-size: 1.3rem; line-height: 1.8; color: #666; max-width: 550px;">أبو سمبل.. حيث تتسلل أشعة الشمس بدقة متناهية لتقبل وجه الملك في موعد لا يخلفه القدر مرتين كل عام.</p>
                        <button style="margin-top: 35px; align-self: start; background: #b8860b; border: none; color: #fff; padding: 20px 50px; cursor: pointer; transition: 0.3s; font-weight: 700; border-radius: 10px;">شاهد المعجزة</button>
                    </div>
                </div>
            </div>
        </section>

        <!-- قسم الروح التاريخية المتطور -->
        <div style="background: linear-gradient(rgba(255,255,255,0.8), rgba(255,255,255,0.8)), url('https://images.unsplash.com/photo-1544923246-77307dd654ca?auto=format&fit=crop&w=1920&q=80') center/cover fixed; padding: 180px 10%; color: #333; position: relative;">
            <div style="max-width: 1000px; background: rgba(255,255,255,0.95); backdrop-filter: blur(20px); padding: 100px; border-left: 15px solid #d4af37; border-radius: 0 50px 50px 0; box-shadow: 0 40px 100px rgba(0,0,0,0.1); margin: 0 auto;">
                <div style="position: absolute; top: 40px; right: 40px; font-size: 8rem; opacity: 0.1; color: #b8860b;">𓂀</div>
                <h2 style="font-size: 4.5rem; font-family: 'Amiri', serif; margin-bottom: 50px; color: #b8860b; text-align: center;">لماذا مصر هي مهد الروح؟</h2>
                <div style="display: grid; gap: 60px;">
                    <div style="display: flex; gap: 40px; align-items: flex-start;">
                        <div style="font-size: 4.5rem; color: #b8860b;">𓋹</div>
                        <div>
                            <h4 style="font-size: 2.2rem; margin-bottom: 15px; color: #4a3728; font-family: 'Amiri', serif;">إرث الحكمة العالمية</h4>
                            <p style="font-size: 1.4rem; color: #6d4c41; line-height: 1.8;">نحن لا نعرض لك آثاراً صماء، بل نكشف لك عن الحكمة التي صاغت ضمير البشرية ونقشت مبادئ الحق والعدل (ماعت) قبل آلاف السنين.</p>
                        </div>
                    </div>
                    <div style="display: flex; gap: 40px; align-items: flex-start;">
                        <div style="font-size: 4.5rem; color: #b8860b;">𓏇</div>
                        <div>
                            <h4 style="font-size: 2.2rem; margin-bottom: 15px; color: #4a3728; font-family: 'Amiri', serif;">كرم الضيافة الملكي</h4>
                            <p style="font-size: 1.4rem; color: #6d4c41; line-height: 1.8;">استشعر دفق الحياة في قلب القاهرة، وتذوق أصالة الضيافة في واحات النخيل، حيث يُعامل الضيف كملك عائد إلى عرشه.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- القسم الختامي: نداء الخلود -->
        <div style="padding: 220px 5%; text-align: center; background: #fffaf0; position: relative; overflow: hidden;">
            <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); font-size: 45rem; opacity: 0.03; color: #b8860b; pointer-events: none; font-family: 'Amiri', serif;">𓉴</div>
            
            <div style="position: relative; z-index: 5;" class="fade-in">
                <h2 style="font-size: clamp(3rem, 8vw, 6rem); font-family: 'Amiri', serif; color: #4a3728; margin-bottom: 40px;">سجل حضورك في تاريخ العالم</h2>
                <p style="font-size: 2.2rem; color: #b8860b; letter-spacing: 12px; margin-bottom: 80px; text-transform: uppercase; font-weight: bold;">مصر تناديك.. لتكون جزءاً من أسطورتها</p>
                <button class="gold-btn" onclick="router.navigate('booking')" style="padding: 35px 120px; background: linear-gradient(135deg, #d4af37, #b8860b); border: none; color: #fff; font-weight: 900; font-size: 2.2rem; cursor: pointer; border-radius: 60px; transition: 0.6s; box-shadow: 0 20px 50px rgba(212, 175, 55, 0.4);">احجز رحلتك الملكية الآن</button>
            </div>
        </div>
    </div>
`,














booking: `
    <div class="fade-in" style="padding: 100px 5%; background: url('https://www.transparenttextures.com/patterns/paper-fibers.png'); min-height: 100vh; display: flex; justify-content: center; align-items: center;">
        <style>
            .booking-card {
                background: rgba(255, 255, 255, 0.95);
                backdrop-filter: blur(10px);
                padding: 60px;
                max-width: 900px;
                width: 100%;
                border-radius: 40px;
                box-shadow: 0 30px 100px rgba(184, 134, 11, 0.15);
                border: 2px solid #f1e4c1;
                position: relative;
                overflow: hidden;
            }
            .booking-card::before {
                content: "𓋹";
                position: absolute;
                top: -20px;
                right: -20px;
                font-size: 15rem;
                color: #b8860b;
                opacity: 0.03;
                pointer-events: none;
            }
            .input-group {
                margin-bottom: 25px;
            }
            .input-group label {
                display: block;
                margin-bottom: 10px;
                color: #4a3728;
                font-weight: 600;
                font-family: 'Cairo', sans-serif;
                font-size: 1.1rem;
            }
            .form-input {
                width: 100%;
                padding: 18px 25px;
                border: 1.5px solid #e0d5b7;
                border-radius: 15px;
                font-size: 1.1rem;
                background: #fff;
                transition: 0.3s;
                color: #4a3728;
                outline: none;
            }
            .form-input:focus {
                border-color: #b8860b;
                box-shadow: 0 0 15px rgba(184, 134, 11, 0.1);
            }
            .grid-inputs {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 20px;
            }
            @media (max-width: 600px) {
                .grid-inputs { grid-template-columns: 1fr; }
            }
            .ritual-option {
                border: 1px solid #e0d5b7;
                padding: 15px;
                border-radius: 12px;
                cursor: pointer;
                transition: 0.3s;
                text-align: center;
                background: white;
            }
            .ritual-option:hover {
                border-color: #b8860b;
                background: #fffaf0;
            }
        </style>

        <div class="booking-card">
            <div style="text-align: center; margin-bottom: 50px;">
                <span style="color: #b8860b; letter-spacing: 5px; text-transform: uppercase; font-weight: bold; font-size: 0.9rem;">دعوة خاصة من قلب التاريخ</span>
                <h2 style="color: #4a3728; font-family: 'Amiri', serif; font-size: 4rem; margin-top: 10px;">احجز طقوسك الملكية</h2>
                <div style="width: 80px; height: 3px; background: #d4af37; margin: 20px auto;"></div>
            </div>

            <div style="display: grid; gap: 10px;">
                <!-- معلومات الرحالة -->
                <div class="input-group">
                    <label>𓀀 اسم الرحالة الكبير</label>
                    <input type="text" id="name" class="form-input" placeholder="اكتب اسمك كما سيُحفر على البردية">
                </div>

                <div class="grid-inputs">
                    <div class="input-group">
                        <label>𓁴 الوجهة المقصودة</label>
                        <select id="dest" class="form-input">
                            <option value="الاقصر">الأقصر: مدينة المائة باب</option>
                            <option value="اسوان">أسوان: جوهرة النيل الهادئة</option>
                            <option value="الجيزة">الجيزة: في حضرة الخلود</option>
                            <option value="الواحات">الواحات: سحر رمال الذهب</option>
                            <option value="البحر الاحمر">البحر الأحمر: لؤلؤة المرجان</option>
                        </select>
                    </div>
                    <div class="input-group">
                        <label>𓏏 عدد المرافقين</label>
                        <input type="number" id="guests" class="form-input" placeholder="كم نفساً سترافقك؟" min="1">
                    </div>
                </div>

                <div class="grid-inputs">
                    <div class="input-group">
                        <label>𓇳 تاريخ بدء الرحلة</label>
                        <input type="date" id="date" class="form-input">
                    </div>
                    <div class="input-group">
                        <label>𓊝 فئة الإقامة</label>
                        <select id="class" class="form-input">
                            <option value="فرعوني">جناح فرعوني ملكي</option>
                            <option value="نبيل">غرف النبلاء الفاخرة</option>
                            <option value="رحالة">إقامة الرحالة الأصيلة</option>
                        </select>
                    </div>
                </div>

                <!-- طقوس إضافية -->
                <div class="input-group">
                    <label>𓏇 اختر طقوسك الخاصة</label>
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 10px;">
                        <div class="ritual-option" onclick="this.style.borderColor='#b8860b'; this.style.background='#fffaf0'">
                            <span style="display:block; font-size: 1.5rem;">𓊛</span>
                            عشاء على ذهبية نيلية
                        </div>
                        <div class="ritual-option" onclick="this.style.borderColor='#b8860b'; this.style.background='#fffaf0'">
                            <span style="display:block; font-size: 1.5rem;">𓁠</span>
                            شروق من المنطاد
                        </div>
                        <div class="ritual-option" onclick="this.style.borderColor='#b8860b'; this.style.background='#fffaf0'">
                            <span style="display:block; font-size: 1.5rem;">𓋹</span>
                            جلسة تأمل ملكية
                        </div>
                    </div>
                </div>

                <div class="input-group" style="margin-top: 20px;">
                    <button onclick="handleBooking()" style="width: 100%; padding: 25px; background: linear-gradient(135deg, #d4af37, #b8860b); color: white; border: none; border-radius: 15px; font-weight: bold; font-size: 1.6rem; cursor: pointer; transition: 0.5s; font-family: 'Amiri', serif; box-shadow: 0 15px 35px rgba(184, 134, 11, 0.3);">
                        إرسال الطلب إلى بلاط الملك
                    </button>
                    <p style="text-align: center; color: #8b7355; margin-top: 15px; font-size: 0.9rem;">* سيتم الرد عليك عبر الحمام الزاجل (أو البريد الإلكتروني)</p>
                </div>
            </div>
        </div>
    </div>
`,
















};

/**
 * محرك التوجيه (Router)
 * مسؤول عن تبديل الصفحات بدون تحميل
 */
const router = {
    navigate: function(pageId) {
        const contentArea = document.getElementById('app-content');
        if (!contentArea) return;
        
        contentArea.innerHTML = pages[pageId] || '<h2>الصفحة غير موجودة</h2>';
        
        document.querySelectorAll('.nav-links a').forEach(link => link.classList.remove('active'));
        const activeLink = document.getElementById(`link-${pageId}`);
        if(activeLink) activeLink.classList.add('active');

        window.location.hash = pageId;
        window.scrollTo(0, 0);
    }
};

/**
 * معالج الحجز
 */
function handleBooking() {
    const name = document.getElementById('name').value;
    const dest = document.getElementById('dest').value;
    if(!name) return alert('يرجى كتابة الاسم أولاً');
    alert(`تم استلام طلبك يا ${name}! سيتم ترتيب رحلتك إلى ${dest} قريباً.`);
}

/**
 * إعدادات الوضع الليلي
 */
const themeBtn = document.getElementById('themeToggle');
if(themeBtn) {
    themeBtn.addEventListener('click', () => {
        const isDark = document.body.getAttribute('data-theme') === 'dark';
        document.body.setAttribute('data-theme', isDark ? 'light' : 'dark');
        themeBtn.textContent = isDark ? '🌙' : '☀️';
    });
}

// تشغيل الصفحة الرئيسية عند التحميل
window.onload = () => {
    const hash = window.location.hash.replace('#', '') || 'home';
    router.navigate(hash);
};











window.handleBookingSubmit = function() {
    const name = document.getElementById('booking_name').value;
    const dest = document.getElementById('booking_dest').value;
    
    if(!name) {
        alert("يا رحالة، من فضلك سجل اسمك في البردية أولاً!");
        return;
    }
    
    alert(`تم استلام طلبك يا ${name}! \nوجهتك إلى ${dest} قيد التحضير في بلاط الملك.`);
    // هنا يمكن إضافة كود لإرسال البيانات لقاعدة بيانات إذا أردت
};













function toggleMenu() {
    document.querySelector('.nav-links').classList.toggle('active');
}