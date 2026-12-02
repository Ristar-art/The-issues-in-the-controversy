<script>
    // Post-processing: bloom, so the light of the throne, the flames and the
    // lightning spill the way light does; a soft vignette; and filmic tone
    // mapping applied last, on the bloomed image.
    import { useTask, useThrelte } from '@threlte/core';
    import { onMount } from 'svelte';
    import { HalfFloatType } from 'three';
    import {
        BloomEffect,
        EffectComposer,
        EffectPass,
        RenderPass,
        ToneMappingEffect,
        ToneMappingMode,
        VignetteEffect
    } from 'postprocessing';

    const { scene, renderer, camera, size, autoRender, renderStage } = useThrelte();

    const composer = new EffectComposer(renderer, { frameBufferType: HalfFloatType, multisampling: 4 });

    $effect(() => {
        composer.setSize($size.width, $size.height);
    });

    $effect(() => {
        composer.removeAllPasses();
        composer.addPass(new RenderPass(scene, $camera));
        composer.addPass(
            new EffectPass(
                $camera,
                new BloomEffect({ intensity: 0.95, luminanceThreshold: 0.92, luminanceSmoothing: 0.25, mipmapBlur: true, radius: 0.72 }),
                new VignetteEffect({ offset: 0.32, darkness: 0.55 }),
                new ToneMappingEffect({ mode: ToneMappingMode.ACES_FILMIC })
            )
        );
    });

    onMount(() => {
        const before = autoRender.current;
        autoRender.set(false);
        return () => {
            autoRender.set(before);
            composer.dispose();
        };
    });

    useTask((delta) => composer.render(delta), { stage: renderStage, autoInvalidate: false });
</script>
