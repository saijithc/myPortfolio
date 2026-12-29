import 'package:flutter/material.dart';
import 'package:my_portfolio/models/project.dart';
import 'package:responsive_framework/responsive_framework.dart';
import 'package:url_launcher/url_launcher.dart';
import '../constants/app_theme.dart';

class ProjectDetailsPage extends StatelessWidget {
  final Project project;
  const ProjectDetailsPage({super.key, required this.project});

  @override
  Widget build(BuildContext context) {
    final isMobile = ResponsiveBreakpoints.of(context).isMobile;
    return Scaffold(
    
      body: SingleChildScrollView(
        padding: EdgeInsets.symmetric(horizontal: isMobile ? 16 : 32, vertical: 24),
        child: Center(
          child: ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 1200),
            child: isMobile
                ? Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                       _header(context),
                        const SizedBox(height: 24),
                      _buildHeroImage(context, height: 420),
                      const SizedBox(height: 24),
                      _buildTitleBlock(context),
                      const SizedBox(height: 20),
                      _buildTechnologiesBlock(context),
                      const SizedBox(height: 20),
                      _buildFeaturesBlock(context),
                      const SizedBox(height: 24),
                      _buildLinksBlock(context),
                    ],
                  )
                : Row(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Expanded(
                        flex: 1,
                        child: Column(
                          children: [
                                 _header(context),
                        const SizedBox(height: 24),
                            _buildHeroImage(context, height: 520),
                          ],
                        ),
                      ),
                      const SizedBox(width: 32),
                      Expanded(
                        flex: 1,
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                                  const SizedBox(height: 60),
                            _buildTitleBlock(context),
                            const SizedBox(height: 20),
                            _buildTechnologiesBlock(context),
                            const SizedBox(height: 20),
                            _buildFeaturesBlock(context, limit: 12),
                            const SizedBox(height: 24),
                            _buildLinksBlock(context),
                          ],
                        ),
                      ),
                    ],
                  ),
          ),
        ),
      ),
    );
  }

  Row _header(BuildContext context) {
    return Row(
        children: [
          IconButton(onPressed: () {
            Navigator.pop(context);
          }, icon: const Icon(Icons.arrow_back_ios_rounded)),
          Text(
            project.title,
            style: context.theme.headingSmall.copyWith(color: context.theme.textPrimary),
          ),
        ],
      );
  }

  Widget _buildHeroImage(BuildContext context, {required double height}) {
    return Center(
      child: SizedBox(
        height: height,
        child: ClipRRect(
          borderRadius: BorderRadius.circular(24),
          child: AspectRatio(
            aspectRatio: 9 / 19.5,
            child: Hero(
              tag: 'project-image-${project.imageUrl}',
              child: project.imageUrl.isNotEmpty
                  ? Image.asset(project.imageUrl, fit: BoxFit.cover)
                  : Icon(Icons.image, size: 64, color: context.theme.neonGreen),
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildTitleBlock(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          project.title,
          style: context.theme.headingSmall.copyWith(
            color: context.theme.textPrimary,
            fontWeight: FontWeight.bold,
          ),
        ),
        const SizedBox(height: 10),
        Text(
          project.description,
          style: context.theme.bodyMedium.copyWith(
            color: context.theme.textSecondary,
            height: 1.4,
          ),
        ),
        const SizedBox(height: 12),
        Text(
          project.longDescription,
          style: context.theme.bodySmall.copyWith(
            color: context.theme.textTertiary,
            height: 1.5,
          ),
        ),
      ],
    );
  }

  Widget _buildTechnologiesBlock(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          'Technologies',
          style: context.theme.bodyMedium.copyWith(
            color: context.theme.textPrimary,
            fontWeight: FontWeight.w600,
          ),
        ),
        const SizedBox(height: 8),
        Wrap(
          spacing: 8,
          runSpacing: 8,
          children: project.technologies.map<Widget>((tech) {
            return Container(
              padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
              decoration: BoxDecoration(
                color: context.theme.neonGreen.withOpacity(0.1),
                borderRadius: BorderRadius.circular(12),
                border: Border.all(
                  color: context.theme.neonGreen.withOpacity(0.3),
                  width: 1,
                ),
              ),
              child: Text(
                tech,
                style: context.theme.bodySmall.copyWith(
                  color: context.theme.neonGreen,
                  fontWeight: FontWeight.w600,
                ),
              ),
            );
          }).toList(),
        ),
      ],
    );
  }

  Widget _buildFeaturesBlock(BuildContext context, {int? limit}) {
    final items = limit != null ? project.features.take(limit) : project.features;
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          'Highlights',
          style: context.theme.bodyMedium.copyWith(
            color: context.theme.textPrimary,
            fontWeight: FontWeight.w600,
          ),
        ),
        const SizedBox(height: 10),
        ...items.map<Widget>((feature) {
          return Padding(
            padding: const EdgeInsets.only(bottom: 10),
            child: Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Container(
                  margin: const EdgeInsets.only(top: 6),
                  width: 6,
                  height: 6,
                  decoration: const BoxDecoration(
                    color: context.theme.neonGreen,
                    shape: BoxShape.circle,
                  ),
                ),
                const SizedBox(width: 10),
                Expanded(
                  child: Text(
                    feature,
                    style: context.theme.bodySmall.copyWith(
                      color: context.theme.textSecondary,
                      height: 1.5,
                    ),
                  ),
                ),
              ],
            ),
          );
        }),
      ],
    );
  }

  Widget _buildLinksBlock(BuildContext context) {
    return Wrap(
      spacing: 12,
      runSpacing: 12,
      children: [
        if (project.androidUrl != null)
          _linkButton(
            context: context,
            icon: Icons.android,
            label: 'Android',
            onTap: () => _launch(project.androidUrl!),
          ),
        if (project.iosUrl != null)
          _linkButton(
            context: context,
            icon: Icons.apple,
            label: 'iOS',
            onTap: () => _launch(project.iosUrl!),
          ),
        if (project.webUrl != null)
          _linkButton(
            context: context,
            icon: Icons.public,
            label: 'Web',
            onTap: () => _launch(project.webUrl!),
          ),
      ],
    );
  }

  Widget _linkButton({required BuildContext context, required IconData icon, required String label, required VoidCallback onTap}) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(10),
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
        decoration: BoxDecoration(
          borderRadius: BorderRadius.circular(10),
          border: Border.all(color: context.theme.neonGreen.withOpacity(0.35), width: 1),
          color: context.theme.neonGreen.withOpacity(0.08),
        ),
        child: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            Icon(icon, size: 18, color: context.theme.neonGreen),
            const SizedBox(width: 8),
            Text(
              label,
              style: context.theme.bodySmall.copyWith(
                color: context.theme.neonGreen,
                fontWeight: FontWeight.w600,
              ),
            ),
          ],
        ),
      ),
    );
  }

  Future<void> _launch(String url) async {
    final uri = Uri.parse(url);
    if (await canLaunchUrl(uri)) {
      await launchUrl(uri);
    }
  }
}


