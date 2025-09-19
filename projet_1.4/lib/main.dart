import 'package:flutter/material.dart';
import 'screens/login.dart';
import 'screens/register.dart';
import 'screens/feed.dart';
import 'screens/profile.dart';
import 'screens/chat.dart';

void main() => runApp(TitanApp());

class TitanApp extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Titan Mobile',
      theme: ThemeData(primarySwatch: Colors.blue),
      initialRoute: '/login',
      routes: {
        '/login': (_) => LoginScreen(),
        '/register': (_) => RegisterScreen(),
        '/feed': (_) => FeedScreen(),
        '/profile': (_) => ProfileScreen(),
        '/chat': (_) => ChatScreen(),
      },
    );
  }
}
