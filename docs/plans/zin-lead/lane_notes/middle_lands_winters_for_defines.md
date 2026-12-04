# Middle Lands winters: model version for the defines lane (27 November 2026)

From map-relief. The defines lane's session was archived when this was sent; the lead has the summary.
Commit 25777146f (scripts/climate.py, prototype.md section W); the post-process version is 1b23c57a6.
Weather blocks for every region: C:\zmap\relief\world\weather_model\ (the model, E4A heights) and C:\zmap\relief\world\weather\ (the post-process).
The lead chose the model set (weather_model) on 27 November 2026; the post-process set is renamed weather_superseded_postprocess and is not to be applied.

## Before (E4A, no term) and after, per region

```
Middle Lands (23): DJF 5.6..17.5 mean 10.3 -> -3.5..14.3 mean 2.7; NovMar 7.8..19.2 -> 2.6..17.0 mean 7.4; snow DJF max 0.207; Jul unchanged True
   253 Northeastern Middle Lands: DJF 6.0 -> 0.9, NovMar 8.3 -> 4.8, snow 0.003 -> 0.103, upland 0.07
   255 Northeastern Middle Lands II: DJF 5.6 -> 2.6, NovMar 7.8 -> 5.7, snow 0.008 -> 0.068, upland 0.0
   267 Northeastern Middle Lands III: DJF 6.6 -> -3.0, NovMar 9.2 -> 2.6, snow 0.0 -> 0.138, upland 0.95
   273 Northern Middle Lands II: DJF 6.9 -> 1.5, NovMar 9.3 -> 5.5, snow 0.0 -> 0.08, upland 0.0
   289 Northwestern Middle Lands: DJF 8.2 -> 2.5, NovMar 10.5 -> 6.5, snow 0.0 -> 0.068, upland 0.0
   290 Northeastern Middle Lands IV: DJF 7.4 -> -2.8, NovMar 10.1 -> 2.9, snow 0.0 -> 0.162, upland 0.9
   300 Northern Middle Lands III: DJF 7.7 -> -2.4, NovMar 10.3 -> 3.3, snow 0.0 -> 0.114, upland 0.1
   314 Northwestern Middle Lands II: DJF 8.7 -> -2.2, NovMar 11.4 -> 3.8, snow 0.0 -> 0.081, upland 0.0
   336 Eastern Middle Lands: DJF 8.8 -> -3.5, NovMar 11.8 -> 3.2, snow 0.0 -> 0.106, upland 0.08
   338 Central Middle Lands: DJF 8.6 -> -3.1, NovMar 11.5 -> 3.3, snow 0.0 -> 0.084, upland 0.01
   339 Western Middle Lands: DJF 9.8 -> 0.4, NovMar 12.3 -> 5.7, snow 0.0 -> 0.114, upland 0.1
   343 Western Middle Lands II: DJF 10.8 -> 5.6, NovMar 13.0 -> 9.4, snow 0.0 -> 0.008, upland 0.35
   356 Central Middle Lands II: DJF 10.2 -> -1.9, NovMar 13.0 -> 4.6, snow 0.0 -> 0.08, upland 0.0
   374 Central Middle Lands III: DJF 10.6 -> -0.7, NovMar 13.2 -> 5.4, snow 0.0 -> 0.12, upland 0.28
   386 Southern Middle Lands: DJF 11.2 -> -0.8, NovMar 14.0 -> 5.5, snow 0.0 -> 0.207, upland 0.37
   398 Southeastern Middle Lands: DJF 13.1 -> 2.8, NovMar 15.6 -> 8.4, snow 0.0 -> 0.063, upland 0.39
   412 Southwestern Middle Lands: DJF 10.1 -> 4.5, NovMar 12.3 -> 8.3, snow 0.0 -> 0.03, upland 1.0
   420 Southwestern Middle Lands II: DJF 14.0 -> 7.5, NovMar 16.1 -> 11.5, snow 0.0 -> 0.0, upland 0.37
   445 Southern Middle Lands II: DJF 15.8 -> 8.7, NovMar 17.9 -> 12.9, snow 0.0 -> 0.0, upland 0.03
   462 Southern Middle Lands III: DJF 16.0 -> 11.1, NovMar 17.9 -> 14.5, snow 0.0 -> 0.0, upland 0.0
   486 Southern Middle Lands IV: DJF 16.6 -> 13.6, NovMar 18.4 -> 16.2, snow 0.0 -> 0.0, upland 0.0
   491 Southern Middle Lands V: DJF 17.5 -> 14.3, NovMar 19.2 -> 17.0, snow 0.0 -> 0.0, upland 0.0
Central Mainland (14): DJF 4.3..20.7 mean 12.8 -> 2.6..20.7 mean 11.9; NovMar 6.5..22.2 -> 5.7..22.2 mean 14.1; snow DJF max 0.068; Jul unchanged True
   254 Northwestern Central Mainland: DJF 5.6 -> 2.6, NovMar 7.8 -> 5.7, snow 0.007 -> 0.068, upland 0.0
   362 Western Central Mainland: DJF 10.9 -> 7.8, NovMar 12.9 -> 10.8, snow 0.0 -> 0.0, upland 0.0
   488 Southwestern Central Mainland: DJF 16.9 -> 13.8, NovMar 18.6 -> 16.5, snow 0.0 -> 0.0, upland 0.0
   489 Southwestern Central Mainland II: DJF 17.2 -> 14.2, NovMar 19.0 -> 16.8, snow 0.0 -> 0.0, upland 0.0
Western Mainland (36): DJF -25.3..15.6 mean -0.6 -> -25.3..15.6 mean -0.6; NovMar -20.8..17.3 -> -20.8..17.3 mean 1.8; snow DJF max 0.540; Jul unchanged True
other land regions changed: 14: Northern Magical Lands 2.0->-0.1, Northwestern Magical Lands 5.5->-4.4, Northwestern Magical Lands II 5.3->2.2, Northwestern Magical Lands III 6.0->2.9, Northwestern Magical Lands IV 5.6->2.1, Central Magical Lands 8.3->8.2, Western Magical Lands 7.2->-5.7, Central Magical Lands IV 11.4->11.0, Southwestern Magical Lands 12.2->1.5, Western Magical Lands II 9.9->3.4, Southwestern Magical Lands II 13.7->5.5, Southwestern Magical Lands III 16.5->15.0, Southwestern Magical Lands IV 18.1->15.0, Northeastern The Ember Lands 19.3->19.2```
