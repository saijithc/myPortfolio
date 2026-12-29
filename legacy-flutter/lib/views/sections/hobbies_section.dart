import 'package:flutter/material.dart';
import 'package:responsive_framework/responsive_framework.dart';
import '../../constants/app_theme.dart';
import '../../utils/text_utils.dart';
import '../hobbies_page.dart';

class HobbiesSection extends StatelessWidget {
  const HobbiesSection({super.key});

  @override
  Widget build(BuildContext context) {
    final isMobile = ResponsiveBreakpoints.of(context).isMobile;

    return Container(
      width: double.infinity,
      padding: EdgeInsets.symmetric(
        horizontal: isMobile ? 20 : 40,
        vertical: isMobile ? 40 : 80,
      ),
      child: Column(
        children: [
          // Section Title
          textCustom(
            text: 'My Hobbies',
            color: context.theme.textPrimary,
            fontSize: isMobile ? 24 : 32,
            fontWeight: FontWeight.bold,
            textAlign: TextAlign.center,
          ),
          
          const SizedBox(height: 20),
          
          // Section Subtitle
          textSemiBoldLarge(
            text: 'Things I love to do in my free time',
            color: context.theme.neonGreen,
            textAlign: TextAlign.center,
          ),
          
          const SizedBox(height: 40),
          
          // Preview Cards
          _buildPreviewCards(context, isMobile),
          
          const SizedBox(height: 40),
          
          // View All Button
          _buildViewAllButton(context),
        ],
      ),
    );
  }

  Widget _buildPreviewCards(BuildContext context, bool isMobile) {
    final previewHobbies = [
      _PreviewHobby(icon: Icons.directions_bike, color: Colors.blue),
      _PreviewHobby(icon: Icons.music_note, color: Colors.purple),
      _PreviewHobby(icon: Icons.terrain, color: Colors.green),
      _PreviewHobby(icon: Icons.camera_alt, color: Colors.amber),
      _PreviewHobby(icon: Icons.menu_book, color: Colors.brown),
      _PreviewHobby(icon: Icons.fitness_center, color: Colors.deepOrange),
    ];

    return Wrap(
      spacing: 20,
      runSpacing: 20,
      alignment: WrapAlignment.center,
      children: previewHobbies.map((hobby) {
        return _buildPreviewCard(context, hobby);
      }).toList(),
    );
  }

  Widget _buildPreviewCard(BuildContext context, _PreviewHobby hobby) {
    return TweenAnimationBuilder<double>(
      duration: const Duration(milliseconds: 800),
      tween: Tween(begin: 0.0, end: 1.0),
      curve: Curves.easeOutBack,
      builder: (context, value, child) {
        return Transform.scale(
          scale: value,
          child: Container(
            width: 100,
            height: 100,
            decoration: BoxDecoration(
              gradient: LinearGradient(
                begin: Alignment.topLeft,
                end: Alignment.bottomRight,
                colors: [
                  hobby.color.withOpacity(0.3),
                  hobby.color.withOpacity(0.1),
                ],
              ),
              borderRadius: BorderRadius.circular(20),
              border: Border.all(
                color: hobby.color.withOpacity(0.5),
                width: 2,
              ),
              boxShadow: [
                BoxShadow(
                  color: hobby.color.withOpacity(0.3),
                  blurRadius: 20,
                  spreadRadius: 2,
                  offset: const Offset(0, 8),
                ),
              ],
            ),
            child: Icon(
              hobby.icon,
              size: 40,
              color: hobby.color,
            ),
          ),
        );
      },
    );
  }

  Widget _buildViewAllButton(BuildContext context) {
    return ElevatedButton(
      onPressed: () {
        Navigator.of(context).push(
          MaterialPageRoute(
            builder: (_) => const HobbiesPage(),
          ),
        );
      },
      style: ElevatedButton.styleFrom(
        backgroundColor: Colors.transparent,
        foregroundColor: context.theme.neonGreen,
        side: BorderSide(color: context.theme.neonGreen, width: 2),
        padding: const EdgeInsets.symmetric(horizontal: 40, vertical: 16),
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(12),
        ),
        elevation: 0,
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          textBoldDefault(
            text: 'View All Hobbies',
            color: context.theme.neonGreen,
          ),
          const SizedBox(width: 12),
          Icon(
            Icons.arrow_forward,
            color: context.theme.neonGreen,
            size: 20,
          ),
        ],
      ),
    );
  }
}

class _PreviewHobby {
  final IconData icon;
  final Color color;

  _PreviewHobby({required this.icon, required this.color});
}

