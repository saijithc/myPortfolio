import 'dart:math' as math;
import 'package:flutter/material.dart';
import 'package:responsive_framework/responsive_framework.dart';
import '../constants/app_theme.dart';
import '../utils/text_utils.dart';

class HobbiesPage extends StatefulWidget {
  const HobbiesPage({super.key});

  @override
  State<HobbiesPage> createState() => _HobbiesPageState();
}

class _HobbiesPageState extends State<HobbiesPage>
    with TickerProviderStateMixin {
  late final List<AnimationController> _controllers;
  late final List<Animation<double>> _fadeAnimations;
  late final List<Animation<Offset>> _slideAnimations;
  late final List<Animation<double>> _scaleAnimations;
  late final AnimationController _backgroundController;

  final List<Hobby> hobbies = [
    Hobby(
      name: 'Cycling',
      icon: Icons.directions_bike,
      description: 'Exploring new routes and staying active',
      color: Colors.blue,
    ),
    Hobby(
      name: 'Music Discovery',
      icon: Icons.music_note,
      description: 'Finding new music and listening to them',
      color: Colors.purple,
    ),
    Hobby(
      name: 'Hiking/Trekking',
      icon: Icons.terrain,
      description: 'Exploring nature and challenging trails',
      color: Colors.green,
    ),
    Hobby(
      name: 'Swimming',
      icon: Icons.pool,
      description: 'Staying fit and enjoying the water',
      color: Colors.cyan,
    ),
    Hobby(
      name: 'Drawing',
      icon: Icons.brush,
      description: 'Expressing creativity through art',
      color: Colors.pink,
    ),
    Hobby(
      name: 'Photography',
      icon: Icons.camera_alt,
      description: 'Capturing moments and beauty',
      color: Colors.amber,
    ),
    Hobby(
      name: 'Videography & Editing',
      icon: Icons.videocam,
      description: 'Creating and editing visual stories',
      color: Colors.red,
    ),
    Hobby(
      name: 'Reading',
      icon: Icons.menu_book,
      description: 'Exploring new worlds through books',
      color: Colors.brown,
    ),
    Hobby(
      name: 'Watching Movies',
      icon: Icons.movie,
      description: 'Enjoying cinema and storytelling',
      color: Colors.indigo,
    ),
    Hobby(
      name: 'Football',
      icon: Icons.sports_soccer,
      description: 'Playing and following the beautiful game',
      color: Colors.orange,
    ),
    Hobby(
      name: 'Cricket',
      icon: Icons.sports_cricket,
      description: 'Playing and watching cricket',
      color: Colors.teal,
    ),
    Hobby(
      name: 'Gym',
      icon: Icons.fitness_center,
      description: 'Building strength and maintaining fitness',
      color: Colors.deepOrange,
    ),
  ];

  @override
  void initState() {
    super.initState();
    
    // Create animation controllers for each hobby
    _controllers = List.generate(
      hobbies.length,
      (index) => AnimationController(
        vsync: this,
        duration: Duration(milliseconds: 600 + (index * 50)),
      ),
    );

    // Create animations for each hobby
    _fadeAnimations = _controllers.map((controller) {
      return Tween<double>(begin: 0.0, end: 1.0).animate(
        CurvedAnimation(
          parent: controller,
          curve: Curves.easeOut,
        ),
      );
    }).toList();

    _slideAnimations = _controllers.map((controller) {
      return Tween<Offset>(
        begin: const Offset(0, 0.3),
        end: Offset.zero,
      ).animate(
        CurvedAnimation(
          parent: controller,
          curve: Curves.easeOutCubic,
        ),
      );
    }).toList();

    _scaleAnimations = _controllers.map((controller) {
      return Tween<double>(begin: 0.8, end: 1.0).animate(
        CurvedAnimation(
          parent: controller,
          curve: Curves.easeOutBack,
        ),
      );
    }).toList();

    // Background animation controller
    _backgroundController = AnimationController(
      vsync: this,
      duration: const Duration(seconds: 20),
    )..repeat();

    // Start animations with staggered delay
    Future.delayed(const Duration(milliseconds: 300), () {
      for (var controller in _controllers) {
        controller.forward();
      }
    });
  }

  @override
  void dispose() {
    for (var controller in _controllers) {
      controller.dispose();
    }
    _backgroundController.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final isMobile = ResponsiveBreakpoints.of(context).isMobile;
    final isTablet = ResponsiveBreakpoints.of(context).isTablet;

    return Scaffold(
      backgroundColor: context.theme.primaryDark,
      body: Stack(
        children: [
          // Animated Background
          _buildAnimatedBackground(),
          
          // Content
          SafeArea(
            child: SingleChildScrollView(
              padding: EdgeInsets.symmetric(
                horizontal: isMobile ? 20 : isTablet ? 40 : 60,
                vertical: isMobile ? 16 : 40,
              ),
              child: Column(
                children: [
                  // Header
                  _buildHeader(context),
                  
                  const SizedBox(height: 40),
                  
                  // Title
                  textCustom(
                    text: 'My Hobbies',
                    color: context.theme.neonGreen,
                    fontSize: isMobile ? 32 : 48,
                    fontWeight: FontWeight.bold,
                    textAlign: TextAlign.center,
                  ),
                  
                  const SizedBox(height: 20),
                  
                  textRegularLarge(
                    text: 'Things I love to do in my free time',
                    color: context.theme.textSecondary,
                    textAlign: TextAlign.center,
                  ),
                  
                  const SizedBox(height: 60),
                  
                  // Hobbies Grid
                  _buildHobbiesGrid(isMobile, isTablet),
                  
                  const SizedBox(height: 80),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildAnimatedBackground() {
    return AnimatedBuilder(
      animation: _backgroundController,
      builder: (context, child) {
        return CustomPaint(
          size: Size.infinite,
          painter: BackgroundPainter(_backgroundController.value, context.theme.neonGreen),
        );
      },
    );
  }

  Widget _buildHeader(BuildContext context) {
    return Row(
      children: [
        IconButton(
          onPressed: () => Navigator.pop(context),
          icon: const Icon(Icons.arrow_back_ios_rounded),
          color: context.theme.textPrimary,
        ),
        const Spacer(),
      ],
    );
  }

  Widget _buildHobbiesGrid(bool isMobile, bool isTablet) {
    final crossAxisCount = isMobile ? 2 : isTablet ? 3 : 4;
    final aspectRatio = isMobile ? 0.75 : isTablet ? 0.8 : 0.85;

    return GridView.builder(
      shrinkWrap: true,
      physics: const NeverScrollableScrollPhysics(),
      gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
        crossAxisCount: crossAxisCount,
        crossAxisSpacing: isMobile ? 16 : 20,
        mainAxisSpacing: isMobile ? 16 : 20,
        childAspectRatio: aspectRatio,
      ),
      itemCount: hobbies.length,
      itemBuilder: (context, index) {
        return AnimatedBuilder(
          animation: _controllers[index],
          builder: (context, child) {
            return FadeTransition(
              opacity: _fadeAnimations[index],
              child: SlideTransition(
                position: _slideAnimations[index],
                child: ScaleTransition(
                  scale: _scaleAnimations[index],
                  child: _buildHobbyCard(hobbies[index], index, isMobile),
                ),
              ),
            );
          },
        );
      },
    );
  }

  Widget _buildHobbyCard(Hobby hobby, int index, bool isMobile) {
    final padding = isMobile ? 12.0 : 20.0;
    final iconSize = isMobile ? 32.0 : 40.0;
    final iconPadding = isMobile ? 12.0 : 16.0;
    
    return TweenAnimationBuilder<double>(
      duration: Duration(milliseconds: 800 + (index * 100)),
      tween: Tween(begin: 0.0, end: 1.0),
      curve: Curves.easeOutBack,
      builder: (context, value, child) {
        return Transform.scale(
          scale: value,
          child: Container(
            decoration: BoxDecoration(
              gradient: LinearGradient(
                begin: Alignment.topLeft,
                end: Alignment.bottomRight,
                colors: [
                  hobby.color.withOpacity(0.2),
                  hobby.color.withOpacity(0.1),
                ],
              ),
              borderRadius: BorderRadius.circular(20),
              border: Border.all(
                color: hobby.color.withOpacity(0.3),
                width: 1.5,
              ),
              boxShadow: [
                BoxShadow(
                  color: hobby.color.withOpacity(0.2),
                  blurRadius: 20,
                  spreadRadius: 2,
                  offset: const Offset(0, 8),
                ),
              ],
            ),
            child: Material(
              color: Colors.transparent,
              child: InkWell(
                borderRadius: BorderRadius.circular(20),
                onTap: () {
                  _onHobbyTap(hobby);
                },
                child: Padding(
                  padding: EdgeInsets.all(padding),
                  child: Column(
                    mainAxisAlignment: MainAxisAlignment.center,
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      // Animated Icon
                      Flexible(
                        flex: 2,
                        child: TweenAnimationBuilder<double>(
                          duration: const Duration(milliseconds: 1500),
                          tween: Tween(begin: 0.0, end: 1.0),
                          curve: Curves.elasticOut,
                          builder: (context, rotationValue, child) {
                            return Transform.rotate(
                              angle: rotationValue * 2 * math.pi,
                              child: Transform.scale(
                                scale: 0.5 + (rotationValue * 0.5),
                                child: Container(
                                  padding: EdgeInsets.all(iconPadding),
                                  decoration: BoxDecoration(
                                    color: hobby.color.withOpacity(0.2),
                                    shape: BoxShape.circle,
                                    border: Border.all(
                                      color: hobby.color.withOpacity(0.5),
                                      width: 2,
                                    ),
                                  ),
                                  child: Icon(
                                    hobby.icon,
                                    size: iconSize,
                                    color: hobby.color,
                                  ),
                                ),
                              ),
                            );
                          },
                        ),
                      ),
                      
                      SizedBox(height: isMobile ? 12 : 16),
                      
                      // Hobby Name
                      Flexible(
                        flex: 1,
                        child: textBoldDefault(
                          text: hobby.name,
                          color: context.theme.textPrimary,
                          textAlign: TextAlign.center,
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                        ),
                      ),
                      
                      SizedBox(height: isMobile ? 4 : 6),
                      
                      // Description
                      Flexible(
                        flex: 1,
                        child: textRegularSmall(
                          text: hobby.description,
                          color: context.theme.textSecondary,
                          textAlign: TextAlign.center,
                          maxLines: 2,
                          overflow: TextOverflow.ellipsis,
                        ),
                      ),
                    ],
                  ),
                ),
              ),
            ),
          ),
        );
      },
    );
  }

  void _onHobbyTap(Hobby hobby) {
    // Optional: Add haptic feedback or show details
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text('${hobby.name}: ${hobby.description}'),
        backgroundColor: hobby.color.withOpacity(0.9),
        duration: const Duration(seconds: 2),
        behavior: SnackBarBehavior.floating,
      ),
    );
  }
}

class Hobby {
  final String name;
  final IconData icon;
  final String description;
  final Color color;

  Hobby({
    required this.name,
    required this.icon,
    required this.description,
    required this.color,
  });
}

class BackgroundPainter extends CustomPainter {
  final double animationValue;
  final Color neonGreenColor;

  BackgroundPainter(this.animationValue, this.neonGreenColor);

  @override
  void paint(Canvas canvas, Size size) {
    final paint = Paint()
      ..style = PaintingStyle.fill
      ..maskFilter = const MaskFilter.blur(BlurStyle.normal, 100);

    // Animated gradient circles
    for (int i = 0; i < 3; i++) {
      final progress = (animationValue + (i * 0.33)) % 1.0;
      final x = size.width * (0.2 + (i * 0.3));
      final y = size.height * (0.3 + math.sin(progress * 2 * math.pi) * 0.2);
      final radius = 150 + (math.sin(progress * 2 * math.pi) * 50);

      paint.shader = RadialGradient(
        colors: [
          neonGreenColor.withOpacity(0.1),
          neonGreenColor.withOpacity(0.05),
          Colors.transparent,
        ],
      ).createShader(
        Rect.fromCircle(center: Offset(x, y), radius: radius),
      );

      canvas.drawCircle(Offset(x, y), radius, paint);
    }
  }

  @override
  bool shouldRepaint(BackgroundPainter oldDelegate) {
    return oldDelegate.animationValue != animationValue;
  }
}

