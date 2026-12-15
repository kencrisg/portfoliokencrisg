---
title: FindMyFamily
img: /assets/findmyfamily.JPEG
img_alt: FindMyFamily, aplicación de localización familiar.
description: |
  FindMyFamily es una aplicación móvil que permite pedir la ubicación de un familiar y verla en el mapa.
  Para este proyecto personal diseñé y desarrollé el backend en .NET (C#), que conecta la app de React Native y Expo con los servicios de localización.
tags:
  - Software
  - .NET (C#)
  - React Native (Expo)
  - Firebase
---

## Código en GitHub

- [Backend en .NET y C#](https://github.com/kencrisg/FindMyFamily.backend)
- [Aplicación móvil en React Native y Expo](https://github.com/kencrisg/FindMyFamily.Mobile)

## ¿Cómo funciona la localización?

Puedes consultar la última ubicación conocida de un familiar o pedir una actualización desde el mapa. Elegí este modelo bajo demanda para evitar que el teléfono tenga que enviar coordenadas GPS continuamente.

Cuando solicitas una actualización, la API comprueba que ambos pertenezcan al mismo grupo familiar. Luego envía una notificación silenciosa mediante **Firebase Cloud Messaging** para que el teléfono de tu familiar obtenga su ubicación en segundo plano.

Al recibir las coordenadas, el backend las guarda en **PostgreSQL** y las comunica al grupo mediante **SignalR**. Así, el mapa se actualiza sin que tengas que recargarlo.

## Arquitectura del backend

Apliqué Arquitectura Limpia para separar las reglas de negocio de los servicios externos. Organicé el backend en tres proyectos.

- **Api** expone la API REST con ASP.NET Core, valida los tokens JWT y gestiona las conexiones de SignalR.
- **Core** contiene las reglas de los grupos familiares y los casos de uso para solicitar y registrar ubicaciones.
- **Infrastructure** gestiona el acceso a PostgreSQL con Entity Framework Core, la generación de tokens JWT y el envío de notificaciones con Firebase.
