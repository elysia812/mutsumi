=== 音乐资源目录 ===

本目录专门用于存放各类音乐资源文件，包括但不限于：
- MP3格式音频文件
- WAV格式音频文件
- OGG格式音频文件
- 其他浏览器支持的音频格式

使用说明：
1. 将音乐文件直接放入此目录
2. 确保文件名不含特殊字符和中文（推荐使用英文或数字命名）
3. 在HTML中通过相对路径引用，示例：
   <source src="sound/song.mp3" type="audio/mpeg">
4. 或通过JavaScript动态设置：
   window.MusicPlayer.setSource('sound/song.mp3');

推荐文件命名规范：
- 主背景音乐：bgm_main.mp3
- 角色主题曲：theme_mutsumi.mp3
- 剧情音乐：story_crychic.mp3

支持的音频格式：
- MP3 (audio/mpeg)
- WAV (audio/wav)
- OGG (audio/ogg)
- AAC (audio/aac)
- FLAC (audio/flac)