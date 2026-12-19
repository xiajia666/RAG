"""跨文档关联类问题。"""
from ragas.testset.synthesizers.multi_hop.specific import MultiHopSpecificQuerySynthesizer

from .base import EvaluationTypeDefinition


def _create_synthesizer(llm):
    return MultiHopSpecificQuerySynthesizer(
        name="cross_document",
        llm=llm,
        llm_context=(
            "Generate a question that must combine concrete facts from at least two different source "
            "documents. The answer must cite or clearly reflect both pieces of context and must not use outside knowledge."
        ),
    )


EVALUATION_TYPE = EvaluationTypeDefinition(
    name="cross_document",
    label="跨文档关联类",
    implemented=True,
    default_weight=0.1,
    synthesizer_factory=_create_synthesizer,
)
